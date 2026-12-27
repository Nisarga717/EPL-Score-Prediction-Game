"use client";

import { useMemo, useState } from "react";
import type { ScorerDraft } from "@/types/prediction";
import { GoalBalanceIndicator } from "./GoalBalanceIndicator";
import { SelectedScorerRow } from "./SelectedScorerRow";

export interface SquadPlayerOption {
  id: number;
  webName: string;
  position: string;
  teamId: number;
}

interface ScorerPickerSectionProps {
  title: string;
  targetGoals: number;
  squad: SquadPlayerOption[];
  selectedScorers: ScorerDraft[];
  totalAssigned: number;
  disabled?: boolean;
  onAdjustScorer: (player: Omit<ScorerDraft, "goals">, delta: 1 | -1) => void;
}

export function ScorerPickerSection({
  title,
  targetGoals,
  squad,
  selectedScorers,
  totalAssigned,
  disabled,
  onAdjustScorer,
}: ScorerPickerSectionProps) {
  const [query, setQuery] = useState("");
  const remaining = Math.max(0, targetGoals - totalAssigned);

  const filteredPlayers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return squad.slice(0, 12);
    return squad.filter((p) => p.webName.toLowerCase().includes(q)).slice(0, 12);
  }, [query, squad]);

  return (
    <div className="space-y-3 rounded-xl border border-neutral-200 p-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-neutral-900">{title}</h4>
        <GoalBalanceIndicator
          sideLabel={title}
          assigned={totalAssigned}
          target={targetGoals}
        />
      </div>

      {targetGoals === 0 ? (
        <p className="text-xs text-neutral-500">
          Scoreline is 0 goals—no goalscorers required.
        </p>
      ) : (
        <>
          <div className="space-y-1.5">
            {selectedScorers.map((scorer) => (
              <SelectedScorerRow
                key={scorer.playerId}
                scorer={scorer}
                canIncrement={remaining > 0}
                disabled={disabled}
                onAdjust={(delta) =>
                  onAdjustScorer(
                    {
                      playerId: scorer.playerId,
                      playerName: scorer.playerName,
                      teamId: scorer.teamId,
                    },
                    delta
                  )
                }
              />
            ))}
          </div>

          <input
            type="text"
            value={query}
            disabled={disabled || remaining === 0}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${title} player to add...`}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm disabled:bg-neutral-100"
          />

          {remaining > 0 && !disabled && (
            <div className="max-h-40 divide-y divide-neutral-100 overflow-y-auto rounded-lg border border-neutral-200">
              {filteredPlayers.map((player) => (
                <button
                  key={player.id}
                  type="button"
                  onClick={() => {
                    onAdjustScorer(
                      {
                        playerId: player.id,
                        playerName: player.webName,
                        teamId: player.teamId,
                      },
                      1
                    );
                    setQuery("");
                  }}
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-neutral-50"
                >
                  <span>{player.webName}</span>
                  <span className="text-xs text-neutral-400">{player.position}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}