import type { ConstructorStandings } from "../types/constructor";
import type { DriverStandings } from "../types/driver";
import type { Race, RaceResult } from "../types/race";
import type { RawConstructorStandingsResponse } from "../types/raw/rawConstructor";
import type { RawDriverStandingsResponse } from "../types/raw/rawDriver";
import type {
  RawRaceResponse,
  RawRaceResultsResponse,
} from "../types/raw/rawRace";
import { constructorStandingsMap } from "./maps/constructorMap";
import { driverStandingsMap } from "./maps/driverMap";
import { raceMap, raceResultMap } from "./maps/raceMap";

// OPEN SOURCE API URL
const BASE_URL = "https://api.jolpi.ca/ergast/f1";

export async function fetchApi<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}/${path}`);
  if (!res.ok) {
    throw new Error(`${res.status}, ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export async function getDriverStandings(
  season: number | "current" = "current",
): Promise<DriverStandings[]> {
  const json = await fetchApi<RawDriverStandingsResponse>(
    `${season}/driverstandings.json`,
  );
  const drivers = json.MRData.StandingsTable.StandingsLists[0];
  return (drivers?.DriverStandings ?? []).map(driverStandingsMap);
}
export async function getConstructorStandings(
  season: number | "current" = "current",
): Promise<ConstructorStandings[]> {
  const json = await fetchApi<RawConstructorStandingsResponse>(
    `${season}/constructorstandings.json`,
  );
  const constructors = json.MRData.StandingsTable.StandingsLists[0];
  return (constructors?.ConstructorStandings ?? []).map(
    constructorStandingsMap,
  );
}
export async function getSeasonRaces(
  season: number | "current" = "current",
): Promise<Race[]> {
  const json = await fetchApi<RawRaceResponse>(
    `${season}/races.json?limit=100`,
  );
  return json.MRData.RaceTable.Races.map(raceMap);
}
export async function getRaceResults(
  season: number | "current",
  round: number | "last" | "next",
): Promise<RaceResult[]> {
  const json = await fetchApi<RawRaceResultsResponse>(
    `${season}/${round}/results.json?limit=100`,
  );
  const races = json.MRData.RaceTable.Races[0];
  return (races?.Results ?? []).map(raceResultMap);
}
