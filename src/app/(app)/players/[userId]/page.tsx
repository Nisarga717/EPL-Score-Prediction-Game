import Link from "next/link";
import { notFound } from "next/navigation";
import { UserHistoryList, type HistoryItem } from "@/components/leaderboard/UserHistoryList";
import { createClient } from "@/lib/supabase/server";

export default async function PlayerHistoryPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, username, total_points, exact_scores")
    .eq("id", userId)
    .maybeSingle();

  if (!profile) notFound();

  // RLS automatically restricts other users' predictions to matches where now() >= kickoff_time
  const { data: rows } = await supabase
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
        is_finished,
        is_scored,
        home_team:teams!fixtures_home_team_id_fkey (name, short_name, code),
        away_team:teams!fixtures_away_team_id_fkey (name, short_name, code)
      )
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  const items: HistoryItem[] = (rows ?? [])
    .map((row) => {
      const fx = Array.isArray(row.fixture) ? row.fixture[0] : row.fixture;
      if (!fx) return null;
      const homeTeam = Array.isArray(fx.home_team) ? fx.home_team[0] : fx.home_team;
      const awayTeam = Array.isArray(fx.away_team) ? fx.away_team[0] : fx.away_team;
      if (!homeTeam || !awayTeam) return null;

      return {
        id: row.id,
        pred_home_score: row.pred_home_score,
        pred_away_score: row.pred_away_score,
        points_earned: row.points_earned,
        is_exact_score: row.is_exact_score,
        fixture: {
          gameweek: fx.gameweek,
          kickoff_time: fx.kickoff_time,
          home_score: fx.home_score,
          away_score: fx.away_score,
          is_finished: fx.is_finished,
          is_scored: fx.is_scored,
          home_team: homeTeam,
          away_team: awayTeam,
        },
      };
    })
    .filter((item): item is HistoryItem => item !== null);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white px-4 py-3">
        <div>
          <Link href="/leaderboard" className="text-xs font-medium text-neutral-500 hover:underline">
            ← Back to Leaderboard
          </Link>
          <h1 className="text-lg font-bold text-neutral-900">@{profile.username}</h1>
        </div>
        <div className="flex items-center gap-4 text-sm tabular-nums">
          <span>
            Exact: <strong>{profile.exact_scores}</strong>
          </span>
          <span>
            Total: <strong>{profile.total_points} pts</strong>
          </span>
        </div>
      </div>

      <UserHistoryList items={items} />
    </section>
  );
}