import type { ActualScorerEntry, ScoreBreakdown, ScorerDraft } from "@/types/prediction";

function sign(n: number): -1 | 0 | 1 {
  if (n > 0) return 1;
  if (n < 0) return -1;
  return 0;
}

export function calculateMatchPoints(params: {
  predHome: number;
  predAway: number;
  actualHome: number;
  actualAway: number;
  predictedScorers: ScorerDraft[];
  actualScorers: ActualScorerEntry[];
}): ScoreBreakdown {
  const { predHome, predAway, actualHome, actualAway, predictedScorers, actualScorers } = params;

  const isExactScore = predHome === actualHome && predAway === actualAway;
  let scorelinePoints = 0;
  let closenessBonus = 0;

  if (isExactScore) {
    scorelinePoints = 5;
  } else {
    const predDiff = predHome - predAway;
    const actualDiff = actualHome - actualAway;
    const sameResult = sign(predDiff) === sign(actualDiff);

    if (sameResult && predDiff === actualDiff) {
      scorelinePoints = 3;
    } else if (sameResult) {
      scorelinePoints = 2;
    }

    if (Math.abs(predHome - actualHome) <= 1) closenessBonus += 1;
    if (Math.abs(predAway - actualAway) <= 1) closenessBonus += 1;
  }

  const actualMap = new Map<number, number>();
  for (const row of actualScorers) {
    actualMap.set(row.playerId, (actualMap.get(row.playerId) ?? 0) + row.goalsScored);
  }

  let scorerPoints = 0;
  let multiGoalBonus = 0;

  for (const pick of predictedScorers) {
    const actualGoals = actualMap.get(pick.playerId) ?? 0;
    const matchedGoals = Math.min(pick.goals, actualGoals);
    scorerPoints += matchedGoals * 3;

    if (pick.goals >= 2 && actualGoals >= 2) {
      multiGoalBonus += 2;
    }
  }

  return {
    scorelinePoints,
    closenessBonus,
    scorerPoints,
    multiGoalBonus,
    totalPoints: scorelinePoints + closenessBonus + scorerPoints + multiGoalBonus,
    isExactScore,
  };
}