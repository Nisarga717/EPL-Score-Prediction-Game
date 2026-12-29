import { notFound } from "next/navigation";
import { io } from "next/cache";
import { GameweekNav } from "@/components/layout/GameweekNav";
import { GameweekBoard } from "@/components/fixtures/GameweekBoard";
import {
  getGameweekFixtures,
  getSquadsByTeamIds,
  getUserPredictionsForFixtures,
} from "@/features/fixtures/queries";
import { createClient } from "@/lib/supabase/server";

export default async function GameweekDetailPage({
  params,
}: {
  params: Promise<{ gw: string }>;
}) {
  await io();

  const { gw: rawGw } = await params;
  const gw = Number(rawGw);
  if (!Number.isInteger(gw) || gw < 1 || gw > 38) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const fixtures = await getGameweekFixtures(gw);
  const teamIds = Array.from(
    new Set(fixtures.flatMap((f) => [f.home_team.id, f.away_team.id]))
  );

  const [squadsByTeamId, predictionsByFixtureId] = await Promise.all([
    getSquadsByTeamIds(teamIds),
    user ? getUserPredictionsForFixtures(user.id, fixtures.map((f) => f.id)) : {},
  ]);

  return (
    <>
      <GameweekNav currentGw={gw} />
      <GameweekBoard
        fixtures={fixtures}
        squadsByTeamId={squadsByTeamId}
        predictionsByFixtureId={predictionsByFixtureId}
      />
    </>
  );
}