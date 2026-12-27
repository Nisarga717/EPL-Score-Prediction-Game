import {
    LeaderboardTable,
  } from "@/components/leaderboard/LeaderboardTable";
  import type { LeaderboardEntry } from "@/components/leaderboard/LeaderboardRow";
  import { createClient } from "@/lib/supabase/server";
  
  export default async function LeaderboardPage() {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
  
    const { data } = await supabase
      .from("leaderboard")
      .select("rank, user_id, username, predictions_made, exact_scores, total_points");
  
    const entries = (data ?? []) as LeaderboardEntry[];
  
    return (
      <section className="space-y-4">
        <div className="rounded-xl border border-neutral-200 bg-white px-4 py-3">
          <p className="text-xs font-medium text-neutral-500">Premier League</p>
          <h1 className="text-lg font-bold text-neutral-900">Global Leaderboard</h1>
        </div>
  
        <LeaderboardTable entries={entries} currentUserId={user?.id} />
      </section>
    );
  }