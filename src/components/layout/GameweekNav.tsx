import Link from "next/link";

export function GameweekNav({
  currentGw,
  totalGameweeks = 38,
}: {
  currentGw: number;
  totalGameweeks?: number;
}) {
  const prevGw = currentGw > 1 ? currentGw - 1 : null;
  const nextGw = currentGw < totalGameweeks ? currentGw + 1 : null;

  return (
    <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-white px-4 py-3">
      <div>
        <p className="text-xs font-medium text-neutral-500">Premier League</p>
        <h1 className="text-lg font-bold text-neutral-900">Gameweek {currentGw}</h1>
      </div>

      <div className="flex items-center gap-2">
        {prevGw ? (
          <Link
            href={`/gameweeks/${prevGw}`}
            className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:bg-neutral-50"
          >
            ← GW {prevGw}
          </Link>
        ) : (
          <span className="rounded-lg border border-neutral-100 px-3 py-1.5 text-sm text-neutral-300">
            ← Prev
          </span>
        )}

        {nextGw ? (
          <Link
            href={`/gameweeks/${nextGw}`}
            className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium hover:bg-neutral-50"
          >
            GW {nextGw} →
          </Link>
        ) : (
          <span className="rounded-lg border border-neutral-100 px-3 py-1.5 text-sm text-neutral-300">
            Next →
          </span>
        )}
      </div>
    </div>
  );
}