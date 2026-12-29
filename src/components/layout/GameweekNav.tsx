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
    <Card className="flex items-center justify-between px-5 py-4">
      <div>
        <p className="text-[11px] font-medium tracking-[0.14em] text-neutral-500 uppercase">
          Premier League
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Gameweek {currentGw}</h1>
      </div>

      <div className="flex items-center gap-2">
        {prevGw ? (
          <Link href={`/gameweeks/${prevGw}`} className={buttonClass("secondary")}>
            ← GW {prevGw}
          </Link>
        ) : (
          <span className={buttonClass("secondary", "pointer-events-none opacity-40")}>
            ← Prev
          </span>
        )}

        {nextGw ? (
          <Link href={`/gameweeks/${nextGw}`} className={buttonClass("secondary")}>
            GW {nextGw} →
          </Link>
        ) : (
          <span className={buttonClass("secondary", "pointer-events-none opacity-40")}>
            Next →
          </span>
        )}
      </div>
    </Card>
  );
}
