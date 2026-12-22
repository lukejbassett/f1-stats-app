// JOLPICA API RETURNS THIS
export interface RawConstructor {
  constructorId: string;
  url: string;
  name: string;
  nationality: string;
}
export interface RawConstructorStandings {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Constructor: RawConstructor;
}
export interface RawConstructorStandingsResponse {
  MRData: {
    StandingsTable: {
      StandingsLists: {
        season: string;
        round: string;
        ConstructorStandings: RawConstructorStandings[];
      }[];
    };
  };
}
