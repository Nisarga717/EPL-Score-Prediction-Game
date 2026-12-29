"use client";

import type { FixtureWithTeams, UserPredictionRecord } from "@/features/fixtures/queries";
import { formatKickoffLocal, isFixtureLocked } from "@/lib/utils/kickoff";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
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
    <Card className="flex flex-col justify-between gap-4 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-neutral-500">{formatKickoffLocal(fixture.kickoff_time)}</span>
        <FixtureStatusBadge
          isFinished={fixture.is_finished}
          isScored={fixture.is_scored}
          isLocked={locked}
        />
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-3">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <TeamBadge code={fixture.home_team.code} shortName={fixture.home_team.short_name} />
          <span className="min-w-0 truncate text-xs font-semibold text-ink sm:text-sm">
            {fixture.home_team.name}
          </span>
        </div>

        <div className="whitespace-nowrap rounded-lg bg-neutral-100 px-2 py-1 font-mono text-xs font-medium text-ink tabular-nums sm:px-3 sm:text-sm">
          {fixture.is_finished ? `${fixture.home_score ?? 0} - ${fixture.away_score ?? 0}` : "vs"}
        </div>

        <div className="flex min-w-0 items-center justify-end gap-1.5 sm:gap-2">
          <span className="min-w-0 truncate text-right text-xs font-semibold text-ink sm:text-sm">
            {fixture.away_team.name}
          </span>
          <TeamBadge code={fixture.away_team.code} shortName={fixture.away_team.short_name} />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-neutral-100 pt-3 text-xs">
        {prediction ? (
          <div className="flex items-center gap-2 text-neutral-600">
            <span>
              Pick:{" "}
              <span className="font-mono font-semibold text-ink tabular-nums">
                {prediction.pred_home_score}–{prediction.pred_away_score}
              </span>
            </span>
            {fixture.is_scored && (
              <Badge variant="muted" className="font-mono normal-case tracking-normal">
                +{prediction.points_earned}
              </Badge>
            )}
          </div>
        ) : (
          <span className="text-neutral-400">No prediction yet</span>
        )}

        <Button onClick={() => onSelect(fixture)} className="h-8 px-3 text-xs">
          {locked ? "View Pick" : prediction ? "Edit Pick" : "Predict"}
        </Button>
      </div>
    </Card>
  );
}
