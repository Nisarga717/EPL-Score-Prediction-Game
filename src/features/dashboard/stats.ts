import type { DashboardPrediction } from "./queries";

export function predictedCorrectResult(
  prediction: Pick<
    DashboardPrediction,
    "pred_home_score" | "pred_away_score" | "home_score" | "away_score"
  >
): boolean {
  const predictedResult = Math.sign(
    prediction.pred_home_score - prediction.pred_away_score
  );
  const actualResult = Math.sign(
    (prediction.home_score ?? 0) - (prediction.away_score ?? 0)
  );
  return predictedResult === actualResult;
}
