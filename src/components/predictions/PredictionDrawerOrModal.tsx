"use client";

import { useState, useTransition } from "react";
import { savePredictionAction } from "@/features/predictions/actions";
import { usePredictionDraft } from "@/features/predictions/usePredictionDraft";
import { isFixtureLocked } from "@/lib/utils/kickoff";
import type { PredictionDraft } from "@/types/prediction";
import { ScorelineInputs } from "./ScorelineInputs";
import { ScorerPickerSection, type SquadPlayerOption } from "./ScorerPickerSection";

interface PredictionDrawerOrModalProps {
  fixtureId: number;
  homeTeamName: string;
  awayTeamName: string;
  kickoffIso: string;
  homeSquad: SquadPlayerOption[];
  awaySquad: SquadPlayerOption[];
  initialDraft: PredictionDraft;
  onClose: () => void;
}

export function PredictionDrawerOrModal({
  fixtureId,
  homeTeamName,
  awayTeamName,
  kickoffIso,
  homeSquad,
  awaySquad,
  initialDraft,
  onClose,
}: PredictionDrawerOrModalProps) {
  const locked = isFixtureLocked(kickoffIso);
  const { draft, setScore, adjustScorer, validation } = usePredictionDraft(initialDraft);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    setMessage(null);
    startTransition(async () => {
      const result = await savePredictionAction({ ...draft, fixtureId });
      if (result.error) {
        setMessage(result.error);
        return;
      }
      onClose();
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl space-y-4 overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-neutral-900">
            {homeTeamName} vs {awayTeamName}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-neutral-500 hover:bg-neutral-100"
          >
            Close
          </button>
        </div>

        {locked && (
          <div className="rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
            Kickoff has passed — predictions are locked.
          </div>
        )}

        <ScorelineInputs
          homeTeamName={homeTeamName}
          awayTeamName={awayTeamName}
          predHomeScore={draft.predHomeScore}
          predAwayScore={draft.predAwayScore}
          disabled={locked || isPending}
          onChangeScore={setScore}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <ScorerPickerSection
            title={homeTeamName}
            targetGoals={draft.predHomeScore}
            squad={homeSquad}
            selectedScorers={draft.homeScorers}
            totalAssigned={validation.homeAssigned}
            disabled={locked || isPending}
            onAdjustScorer={(player, delta) => adjustScorer("home", player, delta)}
          />
          <ScorerPickerSection
            title={awayTeamName}
            targetGoals={draft.predAwayScore}
            squad={awaySquad}
            selectedScorers={draft.awayScorers}
            totalAssigned={validation.awayAssigned}
            disabled={locked || isPending}
            onAdjustScorer={(player, delta) => adjustScorer("away", player, delta)}
          />
        </div>

        {message && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{message}</p>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={locked || isPending || !validation.isValid}
            onClick={handleSave}
            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            {isPending ? "Saving..." : "Save Prediction"}
          </button>
        </div>
      </div>
    </div>
  );
}