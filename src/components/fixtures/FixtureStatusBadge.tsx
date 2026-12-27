import { cn } from "@/lib/utils/cn";

export function FixtureStatusBadge({
  isFinished,
  isScored,
  isLocked,
}: {
  isFinished: boolean;
  isScored: boolean;
  isLocked: boolean;
}) {
  const label = isFinished ? (isScored ? "Scored" : "FT") : isLocked ? "Locked" : "Upcoming";
  const style = isFinished
    ? "bg-neutral-900 text-white"
    : isLocked
      ? "bg-amber-100 text-amber-800"
      : "bg-emerald-50 text-emerald-700";

  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-semibold", style)}>
      {label}
    </span>
  );
}