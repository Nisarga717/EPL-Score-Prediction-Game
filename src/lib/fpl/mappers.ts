import type { FplElement, FplFixture, FplTeam } from "@/types/fpl";

const POSITION_MAP: Record<number, "GKP" | "DEF" | "MID" | "FWD"> = {
  1: "GKP",
  2: "DEF",
  3: "MID",
  4: "FWD",
};

export function mapTeams(teams: FplTeam[]) {
  return teams.map((t) => ({
    id: t.id,
    name: t.name,
    short_name: t.short_name,
    code: t.code,
  }));
}

export function mapPlayers(elements: FplElement[]) {
  return elements.map((el) => ({
    id: el.id,
    name: `${el.first_name} ${el.second_name}`.trim(),
    web_name: el.web_name,
    team_id: el.team,
    position: POSITION_MAP[el.element_type] ?? "MID",
    is_active: el.status !== "u", // 'u' = unavailable / left league in FPL
  }));
}

export function mapFixtures(fixtures: FplFixture[]) {
  return fixtures
    .filter((f) => f.event !== null && f.kickoff_time !== null)
    .map((f) => ({
      id: f.id,
      gameweek: f.event!,
      home_team_id: f.team_h,
      away_team_id: f.team_a,
      kickoff_time: f.kickoff_time!,
      home_score: f.team_h_score,
      away_score: f.team_a_score,
      is_finished: f.finished,
    }));
}

export function extractActualScorers(fixture: FplFixture) {
  const goalStat = fixture.stats.find((s) => s.identifier === "goals_scored");
  if (!goalStat) return [];

  const totals = new Map<number, number>();
  for (const entry of [...goalStat.h, ...goalStat.a]) {
    if (entry.value > 0) {
      totals.set(entry.element, (totals.get(entry.element) ?? 0) + entry.value);
    }
  }

  return Array.from(totals.entries()).map(([player_id, goals_scored]) => ({
    fixture_id: fixture.id,
    player_id,
    goals_scored,
  }));
}                              