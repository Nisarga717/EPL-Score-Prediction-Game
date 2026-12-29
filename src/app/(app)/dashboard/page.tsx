import Link from "next/link";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { RecentPredictions } from "@/components/dashboard/RecentPredictions";
import { getDashboardData } from "@/features/dashboard/queries";
import { predictedCorrectResult } from "@/features/dashboard/stats";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  await io();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const dashboard = await getDashboardData(user.id);
  const scoredPredictions = dashboard.predictions.filter(
    (prediction) => prediction.is_scored
  );
  const correctPredictions = scoredPredictions.filter(predictedCorrectResult).length;
  const wrongPredictions = scoredPredictions.length - correctPredictions;
  const accuracy = scoredPredictions.length
    ? Math.round((correctPredictions / scoredPredictions.length) * 100)
    : 0;

  const pointsByGameweek = new Map<number, number>();
  for (const prediction of scoredPredictions) {
    pointsByGameweek.set(
      prediction.gameweek,
      (pointsByGameweek.get(prediction.gameweek) ?? 0) + prediction.points_earned
    );
  }
  const performance = Array.from(pointsByGameweek, ([gameweek, points]) => ({
    gameweek,
    points,
  }))
    .sort((a, b) => a.gameweek - b.gameweek)
    .slice(-6);

  const stats = [
    {
      label: "Matches predicted",
      value: String(dashboard.predictions_made),
      detail: `${scoredPredictions.length} matches scored`,
    },
    {
      label: "Points earned",
      value: String(dashboard.total_points),
      detail: "Total season points",
    },
    {
      label: "Correct results",
      value: String(correctPredictions),
      detail: "Predicted the match outcome",
      accent: "positive" as const,
    },
    {
      label: "Wrong results",
      value: String(wrongPredictions),
      detail: "Scored matches with a missed outcome",
      accent: "negative" as const,
    },
    {
      label: "Success rate",
      value: `${accuracy}%`,
      detail: "Correct results from scored picks",
    },
    {
      label: "Leaderboard rank",
      value: dashboard.rank ? `#${dashboard.rank}` : "—",
      detail: "Global ranking",
    },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
            Player dashboard
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Your season at a glance
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Welcome back, @{dashboard.username}. Here&apos;s how your predictions are going.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-ink px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
        >
          Make predictions
          <span aria-hidden="true" className="ml-2">→</span>
        </Link>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <PerformanceChart weeks={performance} />
        <RecentPredictions predictions={dashboard.predictions} />
      </div>

      <p className="text-xs text-neutral-500">
        Correct and wrong results count match outcome predictions for scored matches.
        Points may also include scoreline and scorer bonuses.
      </p>
    </section>
  );
}
