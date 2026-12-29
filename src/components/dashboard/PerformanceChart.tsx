import { Card } from "@/components/ui/Card";

export interface GameweekPerformance {
  gameweek: number;
  points: number;
}

export function PerformanceChart({ weeks }: { weeks: GameweekPerformance[] }) {
  const maxPoints = Math.max(...weeks.map((week) => week.points), 1);

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-ink">Points by gameweek</h2>
          <p className="mt-1 text-xs text-neutral-500">Your latest scored gameweeks</p>
        </div>
        <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-600">
          Last {weeks.length}
        </span>
      </div>

      {weeks.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-neutral-200 px-4 py-8 text-center text-sm text-neutral-500">
          Points will appear here after your first predictions are scored.
        </div>
      ) : (
        <div
          className="mt-6 grid h-40 grid-cols-6 items-end gap-2 sm:gap-4"
          role="img"
          aria-label={`Points earned by gameweek: ${weeks
            .map((week) => `gameweek ${week.gameweek}, ${week.points} points`)
            .join("; ")}`}
        >
          {weeks.map((week) => (
            <div key={week.gameweek} className="flex h-full flex-col items-center justify-end gap-2">
              <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                {week.points}
              </span>
              <div className="flex h-24 w-full items-end rounded-t-md bg-neutral-100">
                <div
                  className="w-full rounded-t-md bg-ink transition-[height]"
                  style={{ height: `${Math.max((week.points / maxPoints) * 100, 4)}%` }}
                />
              </div>
              <span className="text-[10px] text-neutral-500">GW {week.gameweek}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
