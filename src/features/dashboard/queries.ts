import { createClient } from "@/lib/supabase/server";

export interface DashboardPrediction {
  id: string;
  gameweek: number;
  kickoff_time: string;
  pred_home_score: number;
  pred_away_score: number;
  points_earned: number;
  is_exact_score: boolean;
  is_scored: boolean;
  home_score: number | null;
  away_score: number | null;
  home_team: string;
  away_team: string;
}

export interface DashboardData {
  username: string;
  total_points: number;
  predictions_made: number;
  rank: number | null;
  predictions: DashboardPrediction[];
}

function firstRelation<T>(relation: T | T[] | null): T | null {
  if (Array.isArray(relation)) return relation[0] ?? null;
  return relation;
}

export async function getDashboardData(userId: string): Promise<DashboardData> {
  const supabase = await createClient();
  const [leaderboardResult, predictionsResult] = await Promise.all([
    supabase
      .from("leaderboard")
      .select("rank, user_id, username, predictions_made, total_points")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("predictions")
      .select(`
        id,
        pred_home_score,
        pred_away_score,
        points_earned,
        is_exact_score,
        fixture:fixtures!predictions_fixture_id_fkey (
          gameweek,
          kickoff_time,
          home_score,
          away_score,
          is_scored,
          home_team:teams!fixtures_home_team_id_fkey (short_name),
          away_team:teams!fixtures_away_team_id_fkey (short_name)
        )
      `)
      .eq("user_id", userId),
  ]);

  if (leaderboardResult.error) {
    throw new Error(`Unable to load leaderboard stats: ${leaderboardResult.error.message}`);
  }
  if (predictionsResult.error) {
    throw new Error(`Unable to load your predictions: ${predictionsResult.error.message}`);
  }

  const predictions: DashboardPrediction[] = (predictionsResult.data ?? [])
    .flatMap((row) => {
      const fixture = firstRelation(row.fixture);
      if (!fixture) return [];

      const homeTeam = firstRelation(fixture.home_team);
      const awayTeam = firstRelation(fixture.away_team);
      if (!homeTeam || !awayTeam) return [];

      return [{
        id: row.id,
        gameweek: fixture.gameweek,
        kickoff_time: fixture.kickoff_time,
        pred_home_score: row.pred_home_score,
        pred_away_score: row.pred_away_score,
        points_earned: row.points_earned,
        is_exact_score: row.is_exact_score,
        is_scored: fixture.is_scored,
        home_score: fixture.home_score,
        away_score: fixture.away_score,
        home_team: homeTeam.short_name,
        away_team: awayTeam.short_name,
      }];
    })
    .sort((a, b) => b.kickoff_time.localeCompare(a.kickoff_time));

  return {
    username: leaderboardResult.data?.username ?? "player",
    total_points: leaderboardResult.data?.total_points ?? 0,
    predictions_made: leaderboardResult.data?.predictions_made ?? predictions.length,
    rank: leaderboardResult.data?.rank ?? null,
    predictions,
  };
}
