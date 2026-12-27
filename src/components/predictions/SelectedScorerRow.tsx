"use client";

import type { ScorerDraft } from "@/types/prediction";

interface SelectedScorerRowProps {
  scorer: ScorerDraft;
  canIncrement: boolean;
  disabled?: boolean;
  onAdjust: (delta: 1 | -1) => void;
}

export function SelectedScorerRow({
  scorer,
  canIncrement,
  disabled,
  onAdjust,
}: SelectedScorerRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 text-sm">
      <span className="font-medium text-neutral-800">{scorer.playerName}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onAdjust(-1)}
          className="h-7 w-7 rounded border border-neutral-300 bg-white font-semibold disabled:opacity-40"
          aria-label={`Remove a goal for ${scorer.playerName}`}
        >
          -
        </button>
        <span className="w-5 text-center font-semibold tabular-nums">{scorer.goals}</span>
        <button
          type="button"
          disabled={disabled || !canIncrement}
          onClick={() => onAdjust(1)}
          className="h-7 w-7 rounded border border-neutral-300 bg-white font-semibold disabled:opacity-40"
          aria-label={`Add a goal for ${scorer.playerName}`}
        >
          +
        </button>
      </div>
    </div>
  );
}