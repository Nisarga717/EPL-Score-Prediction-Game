import {
    LeaderboardTable,
  } from "@/components/leaderboard/LeaderboardTable";
  import { io } from "next/cache";
  import type { LeaderboardEntry } from "@/components/leaderboard/LeaderboardRow";
  import { createClient } from "@/lib/supabase/server";
  
  export default async function LeaderboardPage() {
    await io();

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
        <div className="rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <p className="text-[11px] font-medium tracking-[0.14em] text-neutral-500 uppercase">
            Premier League
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">Global Leaderboard</h1>
        </div>
  
        <LeaderboardTable entries={entries} currentUserId={user?.id} />
      </section>
    );
  }