import type { RawConstructor } from "./rawConstructor";

// JOLPICA API RETURNS THIS
export interface RawDriver {
  driverId: string;
  permanentNumber?: string;
  code?: string;
  url: string;
  givenName: string;
  familyName: string;
  dateOfBirth: string;
  nationality: string;
}
export interface RawDriverStandings {
  position: string;
  positionText: string;
  points: string;
  wins: string;
  Driver: RawDriver;
  Constructors: RawConstructor[];
}
export interface RawDriverStandingsResponse {
  MRData: {
    StandingsTable: {
      StandingsLists: {
        season: string;
        round: string;
        DriverStandings: RawDriverStandings[];
      }[];
    };
  };
}
