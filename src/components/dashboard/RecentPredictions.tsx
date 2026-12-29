import Link from "next/link";
import { Card } from "@/components/ui/Card";
import type { DashboardPrediction } from "@/features/dashboard/queries";
import { predictedCorrectResult } from "@/features/dashboard/stats";

export function RecentPredictions({
  predictions,
}: {
  predictions: DashboardPrediction[];
}) {
  const recent = predictions.slice(0, 5);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-4 py-4 sm:flex-nowrap sm:px-5">
        <div>
          <h2 className="text-base font-semibold text-ink">Recent predictions</h2>
          <p className="mt-1 text-xs text-neutral-500">Your latest match picks and results</p>
        </div>
        <Link
          href="/"
          className="text-xs font-semibold text-neutral-600 underline-offset-4 hover:text-ink hover:underline"
        >
          View fixtures
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="px-5 py-10 text-center">
          <p className="text-sm font-medium text-ink">No predictions yet</p>
          <p className="mt-1 text-xs text-neutral-500">
            Make your first match pick to start tracking your form.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
          >
            Explore fixtures
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-neutral-100">
          {recent.map((prediction) => {
            const correct = prediction.is_scored && predictedCorrectResult(prediction);

            return (
              <div
                key={prediction.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5"
              >
                <div>
                  <p className="text-xs text-neutral-500">Gameweek {prediction.gameweek}</p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {prediction.home_team}
                    <span className="mx-2 text-neutral-400">vs</span>
                    {prediction.away_team}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-mono text-sm font-semibold text-ink tabular-nums">
                      {prediction.pred_home_score}–{prediction.pred_away_score}
                    </p>
                    <p className="text-[10px] text-neutral-500">Your pick</p>
                  </div>
                  {prediction.is_scored ? (
                    <div className="min-w-16 text-right">
                      <p className="font-mono text-sm font-semibold text-ink tabular-nums">
                        +{prediction.points_earned}
                      </p>
                      <p
                        className={`text-[10px] font-medium ${
                          correct ? "text-emerald-700" : "text-rose-700"
                        }`}
                      >
                        {correct ? "Correct result" : "Wrong result"}
                      </p>
                    </div>
                  ) : (
                    <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[10px] font-medium text-neutral-600">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
