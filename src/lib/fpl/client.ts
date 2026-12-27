import type { FplBootstrapResponse, FplFixture } from "@/types/fpl";

const FPL_BOOTSTRAP_URL = "https://fantasy.premierleague.com/api/bootstrap-static/";
const FPL_FIXTURES_URL = "https://fantasy.premierleague.com/api/fixtures/";

const HEADERS = {
  "User-Agent": "epl-prediction-game/1.0",
  Accept: "application/json",
};

export async function fetchFplBootstrap(): Promise<FplBootstrapResponse> {
  const res = await fetch(FPL_BOOTSTRAP_URL, { headers: HEADERS, cache: "no-store" });
  if (!res.ok) {
    throw new Error(`FPL bootstrap failed: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<FplBootstrapResponse>;
}

export async function fetchFplFixtures(): Promise<FplFixture[]> {
  const res = await fetch(FPL_FIXTURES_URL, { headers: HEADERS, cache: "no-store" });
  if (!res.ok) {
    throw new Error(`FPL fixtures failed: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<FplFixture[]>;
}