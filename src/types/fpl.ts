export interface FplTeam {
    id: number;
    name: string;
    short_name: string;
    code: number;
  }
  
  export interface FplElement {
    id: number;
    first_name: string;
    second_name: string;
    web_name: string;
    team: number;
    element_type: number; // 1: GKP, 2: DEF, 3: MID, 4: FWD
    status: string;
  }
  
  export interface FplBootstrapResponse {
    teams: FplTeam[];
    elements: FplElement[];
  }
  
  export interface FplFixtureStatValue {
    value: number;
    element: number;
  }
  
  export interface FplFixtureStat {
    identifier: "goals_scored" | "assists" | "own_goals" | string;
    h: FplFixtureStatValue[];
    a: FplFixtureStatValue[];
  }
  
  export interface FplFixture {
    id: number;
    event: number | null; // Gameweek (can be null for unscheduled matches)
    team_h: number;
    team_a: number;
    kickoff_time: string | null;
    team_h_score: number | null;
    team_a_score: number | null;
    finished: boolean;
    stats: FplFixtureStat[];
  }