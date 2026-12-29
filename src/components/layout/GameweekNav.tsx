import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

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
    <Card className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div>
        <p className="text-[11px] font-medium tracking-[0.14em] text-neutral-500 uppercase">
          Premier League
        </p>
        <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Gameweek {currentGw}
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex">
        {prevGw ? (
          <Link
            href={`/gameweeks/${prevGw}`}
            className={buttonClass("secondary", "w-full justify-center px-2 text-xs sm:w-auto sm:px-3.5 sm:text-sm")}
          >
            ← GW {prevGw}
          </Link>
        ) : (
          <span className={buttonClass("secondary", "pointer-events-none w-full justify-center px-2 text-xs opacity-40 sm:w-auto sm:px-3.5 sm:text-sm")}>
            ← Prev
          </span>
        )}

        {nextGw ? (
          <Link
            href={`/gameweeks/${nextGw}`}
            className={buttonClass("secondary", "w-full justify-center px-2 text-xs sm:w-auto sm:px-3.5 sm:text-sm")}
          >
            GW {nextGw} →
          </Link>
        ) : (
          <span className={buttonClass("secondary", "pointer-events-none w-full justify-center px-2 text-xs opacity-40 sm:w-auto sm:px-3.5 sm:text-sm")}>
            Next →
          </span>
        )}
      </div>
    </Card>
  );
}
