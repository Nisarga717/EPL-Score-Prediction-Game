import { createClient } from "@/lib/supabase/server";
import type { SquadPlayerOption } from "@/components/predictions/ScorerPickerSection";

export interface TeamSummary {
  id: number;
  name: string;
  short_name: string;
  code: number;
}

export interface FixtureWithTeams {
  id: number;
  gameweek: number;
  kickoff_time: string;
  home_score: number | null;
  away_score: number | null;
  is_finished: boolean;
  is_scored: boolean;
  home_team: TeamSummary;
  away_team: TeamSummary;
}

export interface UserPredictionRecord {
  id: string;
  fixture_id: number;
  pred_home_score: number;
  pred_away_score: number;
  points_earned: number;
  is_exact_score: boolean;
  scorers: {
    playerId: number;
    playerName: string;
    teamId: number;
    goals: number;
  }[];
}

export async function getActiveGameweek(): Promise<number> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("fixtures")
    .select("gameweek, is_finished")
    .eq("is_finished", false)
    .order("gameweek", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (data?.gameweek) return data.gameweek;

  const { data: latest } = await supabase
    .from("fixtures")
    .select("gameweek")
    .order("gameweek", { ascending: false })
    .limit(1)
    .maybeSingle();

  return latest?.gameweek ?? 1;
}

export async function getGameweekFixtures(gameweek: number): Promise<FixtureWithTeams[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("fixtures")
    .select(`
      id,
      gameweek,
      kickoff_time,
      home_score,
      away_score,
      is_finished,
      is_scored,
      home_team:teams!fixtures_home_team_id_fkey (id, name, short_name, code),
      away_team:teams!fixtures_away_team_id_fkey (id, name, short_name, code)
    `)
    .eq("gameweek", gameweek)
    .order("kickoff_time", { ascending: true });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id,
    gameweek: row.gameweek,
    kickoff_time: row.kickoff_time,
    home_score: row.home_score,
    away_score: row.away_score,
    is_finished: row.is_finished,
    is_scored: row.is_scored,
    home_team: Array.isArray(row.home_team) ? row.home_team[0] : row.home_team,
    away_team: Array.isArray(row.away_team) ? row.away_team[0] : row.away_team,
  }));
}

export async function getSquadsByTeamIds(
  teamIds: number[]
): Promise<Record<number, SquadPlayerOption[]>> {
  if (teamIds.length === 0) return {};
  const supabase = await createClient();

  const { data } = await supabase
    .from("players")
    .select("id, web_name, position, team_id")
    .in("team_id", teamIds)
    .eq("is_active", true)
    .order("web_name", { ascending: true });

  const grouped: Record<number, SquadPlayerOption[]> = {};
  for (const p of data ?? []) {
    if (!grouped[p.team_id]) grouped[p.team_id] = [];
    grouped[p.team_id].push({
      id: p.id,
      webName: p.web_name,
      position: p.position,
      teamId: p.team_id,
    });
  }
  return grouped;
}

export async function getUserPredictionsForFixtures(
  userId: string,
  fixtureIds: number[]
): Promise<Record<number, UserPredictionRecord>> {
  if (fixtureIds.length === 0) return {};
  const supabase = await createClient();

  const { data } = await supabase
    .from("predictions")
    .select(`
      id,
      fixture_id,
      pred_home_score,
      pred_away_score,
      points_earned,
      is_exact_score,
      predicted_scorers (
        player_id,
        team_id,
        goals_predicted,
        players (web_name)
      )
    `)
    .eq("user_id", userId)
    .in("fixture_id", fixtureIds);

  const map: Record<number, UserPredictionRecord> = {};
  for (const row of data ?? []) {
    const scorers = (row.predicted_scorers ?? []).map((s) => {
      const playerObj = Array.isArray(s.players) ? s.players[0] : s.players;
      return {
        playerId: s.player_id,
        playerName: playerObj?.web_name ?? "Player",
        teamId: s.team_id,
        goals: s.goals_predicted,
      };
    });

    map[row.fixture_id] = {
      id: row.id,
      fixture_id: row.fixture_id,
      pred_home_score: row.pred_home_score,
      pred_away_score: row.pred_away_score,
      points_earned: row.points_earned,
      is_exact_score: row.is_exact_score,
      scorers,
    };
  }
  return map;
}