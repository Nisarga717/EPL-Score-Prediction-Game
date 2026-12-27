import "dotenv/config";
import { createAdminClient } from "../src/lib/supabase/admin";
import { fetchFplBootstrap, fetchFplFixtures } from "../src/lib/fpl/client";
import { mapFixtures, mapPlayers, mapTeams } from "../src/lib/fpl/mappers";

async function seed() {
  const supabase = createAdminClient();

  console.log("Fetching FPL bootstrap and fixtures...");
  const [bootstrap, rawFixtures] = await Promise.all([
    fetchFplBootstrap(),
    fetchFplFixtures(),
  ]);

  const teams = mapTeams(bootstrap.teams);
  const players = mapPlayers(bootstrap.elements);
  const fixtures = mapFixtures(rawFixtures);

  const { error: teamErr } = await supabase
    .from("teams")
    .upsert(teams, { onConflict: "id" });
  if (teamErr) throw new Error(`Teams upsert failed: ${teamErr.message}`);
  console.log(`Upserted ${teams.length} teams.`);

  // Chunk players in batches of 500 to stay well under payload limits
  for (let i = 0; i < players.length; i += 500) {
    const chunk = players.slice(i, i + 500);
    const { error: playerErr } = await supabase
      .from("players")
      .upsert(chunk, { onConflict: "id" });
    if (playerErr) throw new Error(`Players upsert failed: ${playerErr.message}`);
  }
  console.log(`Upserted ${players.length} players.`);

  for (let i = 0; i < fixtures.length; i += 200) {
    const chunk = fixtures.slice(i, i + 200);
    const { error: fixErr } = await supabase
      .from("fixtures")
      .upsert(chunk, { onConflict: "id" });
    if (fixErr) throw new Error(`Fixtures upsert failed: ${fixErr.message}`);
  }
  console.log(`Upserted ${fixtures.length} fixtures.`);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});