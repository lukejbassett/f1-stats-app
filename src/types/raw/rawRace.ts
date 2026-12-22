import type { RawConstructor } from "./rawConstructor";
import type { RawDriver } from "./rawDriver";

// JOLPICA API RETURNS THIS
export interface RawRace {
  season: string;
  round: string;
  raceName: string;
  date: string;
  Circuit: {
    circuitId: string;
    circuitName: string;
    Location: {
      locality: string;
      country: string;
    };
  };
}
export interface RawRaceResult {
  position: string;
  grid: string;
  points: string;
  laps: string;
  status: string;
  Driver: RawDriver;
  Constructor: RawConstructor;
  Time?: { time: string };
}
export interface RawRaceResponse {
  MRData: {
    RaceTable: {
      Races: RawRace[];
    };
  };
}
export interface RawRaceResultsResponse {
  MRData: {
    RaceTable: {
      Races: (RawRace & { Results: RawRaceResult[] })[];
    };
  };
}
