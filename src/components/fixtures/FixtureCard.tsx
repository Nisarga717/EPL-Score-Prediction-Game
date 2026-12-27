"use client";

import type { FixtureWithTeams, UserPredictionRecord } from "@/features/fixtures/queries";
import { formatKickoffLocal, isFixtureLocked } from "@/lib/utils/kickoff";
import { FixtureStatusBadge } from "./FixtureStatusBadge";
import { TeamBadge } from "./TeamBadge";

interface FixtureCardProps {
  fixture: FixtureWithTeams;
  prediction?: UserPredictionRecord;
  onSelect: (fixture: FixtureWithTeams) => void;
}

export function FixtureCard({ fixture, prediction, onSelect }: FixtureCardProps) {
  const locked = isFixtureLocked(fixture.kickoff_time);

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-neutral-500">{formatKickoffLocal(fixture.kickoff_time)}</span>
        <FixtureStatusBadge
          isFinished={fixture.is_finished}
          isScored={fixture.is_scored}
          isLocked={locked}
        />
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="flex items-center gap-2">
          <TeamBadge code={fixture.home_team.code} shortName={fixture.home_team.short_name} />
          <span className="truncate text-sm font-semibold text-neutral-900">
            {fixture.home_team.name}
          </span>
        </div>

        <div className="rounded-lg bg-neutral-100 px-3 py-1 text-sm font-bold tabular-nums text-neutral-900">
          {fixture.is_finished
            ? `${fixture.home_score ?? 0} - ${fixture.away_score ?? 0}`
            : "vs"}
        </div>

        <div className="flex items-center justify-end gap-2">
          <span className="truncate text-right text-sm font-semibold text-neutral-900">
            {fixture.away_team.name}
          </span>
          <TeamBadge code={fixture.away_team.code} shortName={fixture.away_team.short_name} />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-xs">
        {prediction ? (
          <div className="text-neutral-600">
            Pick:{" "}
            <span className="font-semibold text-neutral-900 tabular-nums">
              {prediction.pred_home_score}–{prediction.pred_away_score}
            </span>
            {fixture.is_scored && (
              <span className="ml-2 rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-700">
                +{prediction.points_earned} pts
              </span>
            )}
          </div>
        ) : (
          <span className="text-neutral-400">No prediction yet</span>
        )}

        <button
          type="button"
          onClick={() => onSelect(fixture)}
          className="rounded-lg bg-neutral-900 px-3 py-1.5 font-semibold text-white hover:bg-neutral-800"
        >
          {locked ? "View Pick" : prediction ? "Edit Pick" : "Predict"}
        </button>
      </div>
    </div>
  );
}