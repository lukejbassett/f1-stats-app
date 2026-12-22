// CUSTOM API HANDLING
export interface Constructor {
  id: string;
  url: string;
  name: string;
  nationality: string;
}
export interface ConstructorStandings {
  position: number;
  points: number;
  wins: number;
  Constructor: Constructor;
}
