export interface ScorerDraft {
    playerId: number;
    playerName: string;
    teamId: number;
    goals: number;
  }
  
  export interface PredictionDraft {
    fixtureId: number;
    homeTeamId: number;
    awayTeamId: number;
    predHomeScore: number;
    predAwayScore: number;
    homeScorers: ScorerDraft[];
    awayScorers: ScorerDraft[];
  }
  
  export interface ActualScorerEntry {
    playerId: number;
    goalsScored: number;
  }
  
  export interface ScoreBreakdown {
    scorelinePoints: number;
    closenessBonus: number;
    scorerPoints: number;
    multiGoalBonus: number;
    totalPoints: number;
    isExactScore: boolean;
  }