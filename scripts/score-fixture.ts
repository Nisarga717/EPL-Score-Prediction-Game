import { config } from "dotenv";

config({ path: ".env.local" });

import { createAdminClient } from "../src/lib/supabase/admin";
import { fetchFplFixtures } from "../src/lib/fpl/client";
import { extractActualScorers } from "../src/lib/fpl/mappers";
import { calculateMatchPoints } from "../src/lib/scoring/calculatePoints";

async function scoreFinishedFixtures() {
  const supabase = createAdminClient();

  console.log("Fetching latest fixtures from FPL API...");
  const fplFixtures = await fetchFplFixtures();
  const fplMap = new Map(fplFixtures.map((f) => [f.id, f]));

  // Find fixtures in DB that have not been scored yet
  const { data: unscoredFixtures, error: fixErr } = await supabase
    .from("fixtures")
    .select("id, home_score, away_score, is_finished, is_scored")
    .eq("is_scored", false);

  if (fixErr) throw new Error(`Failed to query fixtures: ${fixErr.message}`);

  const readyToScore = (unscoredFixtures ?? []).filter((dbFix) => {
    const fplFix = fplMap.get(dbFix.id);
    return (
      fplFix &&
      fplFix.finished &&
      fplFix.team_h_score !== null &&
      fplFix.team_a_score !== null
    );
  });

  if (readyToScore.length === 0) {
    console.log("No newly finished fixtures to score.");
    return;
  }

  console.log(`Found ${readyToScore.length} newly finished fixture(s) to score.`);
  const affectedUserIds = new Set<string>();

  for (const dbFix of readyToScore) {
    const fplFix = fplMap.get(dbFix.id)!;
    const actualHome = fplFix.team_h_score!;
    const actualAway = fplFix.team_a_score!;
    const actualScorers = extractActualScorers(fplFix);

    // 1. Update fixture final score and finished flag
    const { error: updateFixErr } = await supabase
      .from("fixtures")
      .update({
        home_score: actualHome,
        away_score: actualAway,
        is_finished: true,
      })
      .eq("id", dbFix.id);

    if (updateFixErr) {
      throw new Error(`Fixture ${dbFix.id} update failed: ${updateFixErr.message}`);
    }

    // 2. Replace actual_scorers for this fixture (safe on retries)
    await supabase.from("actual_scorers").delete().eq("fixture_id", dbFix.id);

    if (actualScorers.length > 0) {
      const { error: scorerErr } = await supabase
        .from("actual_scorers")
        .insert(actualScorers);

      if (scorerErr) {
        throw new Error(`Actual scorers insert failed for fixture ${dbFix.id}: ${scorerErr.message}`);
      }
    }

    // 3. Load all user predictions for this fixture
    const { data: predictions, error: predErr } = await supabase
      .from("predictions")
      .select(`
        id,
        user_id,
        pred_home_score,
        pred_away_score,
        predicted_scorers (
          player_id,
          team_id,
          goals_predicted
        )
      `)
      .eq("fixture_id", dbFix.id);

    if (predErr) {
      throw new Error(`Predictions fetch failed for fixture ${dbFix.id}: ${predErr.message}`);
    }

    // 4. Score each prediction deterministically
    for (const pred of predictions ?? []) {
      const breakdown = calculateMatchPoints({
        predHome: pred.pred_home_score,
        predAway: pred.pred_away_score,
        actualHome,
        actualAway,
        predictedScorers: (pred.predicted_scorers ?? []).map((s) => ({
          playerId: s.player_id,
          playerName: "",
          teamId: s.team_id,
          goals: s.goals_predicted,
        })),
        actualScorers: actualScorers.map((s) => ({
          playerId: s.player_id,
          goalsScored: s.goals_scored,
        })),
      });

      const { error: savePredErr } = await supabase
        .from("predictions")
        .update({
          points_earned: breakdown.totalPoints,
          is_exact_score: breakdown.isExactScore,
          updated_at: new Date().toISOString(),
        })
        .eq("id", pred.id);

      if (savePredErr) {
        throw new Error(`Failed saving points for prediction ${pred.id}: ${savePredErr.message}`);
      }

      affectedUserIds.add(pred.user_id);
    }

    // 5. Mark fixture as scored (idempotency lock)
    const { error: markErr } = await supabase
      .from("fixtures")
      .update({ is_scored: true })
      .eq("id", dbFix.id);

    if (markErr) {
      throw new Error(`Failed marking fixture ${dbFix.id} as scored: ${markErr.message}`);
    }

    console.log(`Scored fixture #${dbFix.id} (${actualHome}-${actualAway}) for ${predictions?.length ?? 0} prediction(s).`);
  }

  // 6. Recompute totals for all affected users directly from predictions (prevents drift)
  for (const userId of affectedUserIds) {
    const { data: userPreds, error: sumErr } = await supabase
      .from("predictions")
      .select("points_earned, is_exact_score")
      .eq("user_id", userId);

    if (sumErr) {
      throw new Error(`Failed summing points for user ${userId}: ${sumErr.message}`);
    }

    const totalPoints = (userPreds ?? []).reduce((sum, p) => sum + (p.points_earned ?? 0), 0);
    const exactScores = (userPreds ?? []).filter((p) => p.is_exact_score).length;

    const { error: profileErr } = await supabase
      .from("profiles")
      .update({
        total_points: totalPoints,
        exact_scores: exactScores,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (profileErr) {
      throw new Error(`Failed updating profile ${userId}: ${profileErr.message}`);
    }
  }

  console.log(`Updated totals for ${affectedUserIds.size} user(s).`);
}

scoreFinishedFixtures().catch((err) => {
  console.error(err);
  process.exit(1);
});