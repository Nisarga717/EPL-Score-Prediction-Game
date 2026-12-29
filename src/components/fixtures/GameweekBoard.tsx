"use client";

import { useState } from "react";
import { PredictionDrawerOrModal } from "@/components/predictions/PredictionDrawerOrModal";
import type { SquadPlayerOption } from "@/components/predictions/ScorerPickerSection";
import type { FixtureWithTeams, UserPredictionRecord } from "@/features/fixtures/queries";
import { FixtureCard } from "./FixtureCard";

interface GameweekBoardProps {
  fixtures: FixtureWithTeams[];
  squadsByTeamId: Record<number, SquadPlayerOption[]>;
  predictionsByFixtureId: Record<number, UserPredictionRecord>;
}

export function GameweekBoard({
  fixtures,
  squadsByTeamId,
  predictionsByFixtureId,
}: GameweekBoardProps) {
  const [activeFixture, setActiveFixture] = useState<FixtureWithTeams | null>(null);

  if (fixtures.length === 0) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-500 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
        No fixtures found for this Gameweek.
      </div>
    );
  }

  const activePick = activeFixture ? predictionsByFixtureId[activeFixture.id] : undefined;

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {fixtures.map((fixture) => (
          <FixtureCard
            key={fixture.id}
            fixture={fixture}
            prediction={predictionsByFixtureId[fixture.id]}
            onSelect={setActiveFixture}
          />
        ))}
      </div>

      {activeFixture && (
        <PredictionDrawerOrModal
          fixtureId={activeFixture.id}
          homeTeamName={activeFixture.home_team.name}
          awayTeamName={activeFixture.away_team.name}
          kickoffIso={activeFixture.kickoff_time}
          homeSquad={squadsByTeamId[activeFixture.home_team.id] ?? []}
          awaySquad={squadsByTeamId[activeFixture.away_team.id] ?? []}
          initialDraft={{
            fixtureId: activeFixture.id,
            homeTeamId: activeFixture.home_team.id,
            awayTeamId: activeFixture.away_team.id,
            predHomeScore: activePick?.pred_home_score ?? 0,
            predAwayScore: activePick?.pred_away_score ?? 0,
            homeScorers: (activePick?.scorers ?? []).filter(
              (s) => s.teamId === activeFixture.home_team.id
            ),
            awayScorers: (activePick?.scorers ?? []).filter(
              (s) => s.teamId === activeFixture.away_team.id
            ),
          }}
          onClose={() => setActiveFixture(null)}
        />
      )}
    </>
  );
}