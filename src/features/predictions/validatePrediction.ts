import type { PredictionDraft, ScorerDraft } from "@/types/prediction";

export function sumScorerGoals(scorers: ScorerDraft[]): number {
  return scorers.reduce((acc, s) => acc + s.goals, 0);
}

export function validatePredictionDraft(draft: PredictionDraft) {
  const homeAssigned = sumScorerGoals(draft.homeScorers);
  const awayAssigned = sumScorerGoals(draft.awayScorers);

  const homeMatches = homeAssigned === draft.predHomeScore;
  const awayMatches = awayAssigned === draft.predAwayScore;

  return {
    homeAssigned,
    awayAssigned,
    homeMatches,
    awayMatches,
    isValid: homeMatches && awayMatches,
  };
}