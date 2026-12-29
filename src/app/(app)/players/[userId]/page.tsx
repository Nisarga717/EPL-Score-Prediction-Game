import Link from "next/link";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { UserHistoryList, type HistoryItem } from "@/components/leaderboard/UserHistoryList";
import { createClient } from "@/lib/supabase/server";

export default async function PlayerHistoryPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  await io();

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
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        <div>
          <Link
            href="/leaderboard"
            className="text-[11px] font-medium tracking-[0.14em] text-neutral-500 uppercase hover:text-ink"
          >
            ← Leaderboard
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">@{profile.username}</h1>
        </div>
        <div className="flex items-center gap-6 font-mono text-sm text-neutral-600 tabular-nums">
          <span>
            Exact <strong className="ml-1 text-ink">{profile.exact_scores}</strong>
          </span>
          <span>
            Points <strong className="ml-1 text-ink">{profile.total_points}</strong>
          </span>
        </div>
      </div>

      <UserHistoryList items={items} />
    </section>
  );
}