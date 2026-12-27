"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isFixtureLocked } from "@/lib/utils/kickoff";
import type { PredictionDraft, ScorerDraft } from "@/types/prediction";
import { validatePredictionDraft } from "./validatePrediction";

export async function savePredictionAction(draft: PredictionDraft) {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "You must be signed in to save a prediction." };
  }

  const validation = validatePredictionDraft(draft);
  if (!validation.isValid) {
    return {
      error: `Goal totals must match scoreline (Home ${validation.homeAssigned}/${draft.predHomeScore}, Away ${validation.awayAssigned}/${draft.predAwayScore}).`,
    };
  }

  const { data: fixture, error: fixtureError } = await supabase
    .from("fixtures")
    .select("id, kickoff_time, home_team_id, away_team_id")
    .eq("id", draft.fixtureId)
    .single();

  if (fixtureError || !fixture) {
    return { error: "Fixture not found." };
  }

  if (isFixtureLocked(fixture.kickoff_time)) {
    return { error: "Kickoff has passed. Predictions for this match are locked." };
  }

  const { data: prediction, error: predError } = await supabase
    .from("predictions")
    .upsert(
      {
        user_id: user.id,
        fixture_id: draft.fixtureId,
        pred_home_score: draft.predHomeScore,
        pred_away_score: draft.predAwayScore,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,fixture_id" }
    )
    .select("id")
    .single();

  if (predError || !prediction) {
    return { error: predError?.message ?? "Failed to save prediction." };
  }

  const combinedScorers: ScorerDraft[] = [
    ...draft.homeScorers.map((s) => ({ ...s, teamId: fixture.home_team_id })),
    ...draft.awayScorers.map((s) => ({ ...s, teamId: fixture.away_team_id })),
  ].filter((s) => s.goals > 0);

  const { error: deleteErr } = await supabase
    .from("predicted_scorers")
    .delete()
    .eq("prediction_id", prediction.id);

  if (deleteErr) {
    return { error: deleteErr.message };
  }

  if (combinedScorers.length > 0) {
    const rows = combinedScorers.map((s) => ({
      prediction_id: prediction.id,
      player_id: s.playerId,
      team_id: s.teamId,
      goals_predicted: s.goals,
    }));

    const { error: insertErr } = await supabase
      .from("predicted_scorers")
      .insert(rows);

    if (insertErr) {
      return { error: insertErr.message };
    }
  }

  revalidatePath("/");
  revalidatePath(`/gameweeks`);
  return { success: true, predictionId: prediction.id };
}