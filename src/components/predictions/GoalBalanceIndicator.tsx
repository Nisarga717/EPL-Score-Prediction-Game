"use client";

import { cn } from "@/lib/utils/cn";

interface GoalBalanceIndicatorProps {
  sideLabel: string;
  assigned: number;
  target: number;
}

export function GoalBalanceIndicator({
  sideLabel,
  assigned,
  target,
}: GoalBalanceIndicatorProps) {
  const matched = assigned === target;

  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium",
        matched
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-800"
      )}
    >
      <span>{sideLabel} scorers</span>
      <span className="tabular-nums">
        {assigned} / {target} {matched ? "matched" : "needed"}
      </span>
    </div>
  );
}