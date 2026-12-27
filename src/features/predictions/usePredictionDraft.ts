"use client";

import { useState } from "react";
import type { PredictionDraft, ScorerDraft } from "@/types/prediction";
import { sumScorerGoals, validatePredictionDraft } from "./validatePrediction";

function clampScorersToScore(scorers: ScorerDraft[], maxGoals: number): ScorerDraft[] {
  if (maxGoals <= 0) return [];
  let remaining = maxGoals;
  const next: ScorerDraft[] = [];

  for (const s of scorers) {
    if (remaining <= 0) break;
    const goals = Math.min(s.goals, remaining);
    next.push({ ...s, goals });
    remaining -= goals;
  }
  return next;
}

export function usePredictionDraft(initial: PredictionDraft) {
  const [draft, setDraft] = useState<PredictionDraft>(initial);

  function setScore(side: "home" | "away", rawScore: number) {
    const score = Math.max(0, Math.min(9, Math.trunc(rawScore)));
    setDraft((prev) => {
      if (side === "home") {
        return {
          ...prev,
          predHomeScore: score,
          homeScorers: clampScorersToScore(prev.homeScorers, score),
        };
      }
      return {
        ...prev,
        predAwayScore: score,
        awayScorers: clampScorersToScore(prev.awayScorers, score),
      };
    });
  }

  function adjustScorer(side: "home" | "away", player: Omit<ScorerDraft, "goals">, delta: 1 | -1) {
    setDraft((prev) => {
      const targetScore = side === "home" ? prev.predHomeScore : prev.predAwayScore;
      const currentList = side === "home" ? prev.homeScorers : prev.awayScorers;
      const currentTotal = sumScorerGoals(currentList);

      if (delta === 1 && currentTotal >= targetScore) return prev;

      const idx = currentList.findIndex((s) => s.playerId === player.playerId);
      let nextList: ScorerDraft[];

      if (idx === -1) {
        if (delta < 0) return prev;
        nextList = [...currentList, { ...player, goals: 1 }];
      } else {
        const nextGoals = currentList[idx].goals + delta;
        nextList =
          nextGoals <= 0
            ? currentList.filter((_, i) => i !== idx)
            : currentList.map((s, i) => (i === idx ? { ...s, goals: nextGoals } : s));
      }

      return side === "home"
        ? { ...prev, homeScorers: nextList }
        : { ...prev, awayScorers: nextList };
    });
  }

  const validation = validatePredictionDraft(draft);

  return { draft, setScore, adjustScorer, validation };
}