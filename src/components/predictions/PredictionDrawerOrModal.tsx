"use client";

import { useState, useTransition } from "react";
import { savePredictionAction } from "@/features/predictions/actions";
import { usePredictionDraft } from "@/features/predictions/usePredictionDraft";
import { isFixtureLocked } from "@/lib/utils/kickoff";
import type { PredictionDraft } from "@/types/prediction";
import { alertClass, Button } from "@/components/ui/Button";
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 sm:p-4">
      <div className="max-h-[calc(100dvh-1rem)] w-full max-w-2xl space-y-4 overflow-y-auto overscroll-contain rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:max-h-[90vh] sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-neutral-500 uppercase">
              Prediction
            </p>
            <h3 className="text-xl font-semibold tracking-tight text-ink">
              {homeTeamName} vs {awayTeamName}
            </h3>
          </div>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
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

        {message && <p className={alertClass}>{message}</p>}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={locked || isPending || !validation.isValid} onClick={handleSave}>
            {isPending ? "Saving..." : "Save Prediction"}
          </Button>
        </div>
      </div>
    </div>
  );
}