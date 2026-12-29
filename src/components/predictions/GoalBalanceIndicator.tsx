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
        "flex items-center justify-between rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase",
        matched ? "bg-ink text-white" : "bg-neutral-100 text-neutral-700"
      )}
    >
      <span className="sr-only">{sideLabel} scorers</span>
      <span className="font-mono tracking-normal normal-case tabular-nums">
        {assigned}/{target} {matched ? "matched" : "needed"}
      </span>
    </div>
  );
}