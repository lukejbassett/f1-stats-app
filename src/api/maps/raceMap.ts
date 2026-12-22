import type { Race, RaceResult } from "../../types/race";
import type { RawRace, RawRaceResult } from "../../types/raw/rawRace";
import { constructorMap } from "./constructorMap";
import { driverMap } from "./driverMap";

// Converts raw API responses into custom properties
export function raceMap(api: RawRace): Race {
  return {
    season: Number(api.season),
    round: Number(api.round),
    name: api.raceName,
    date: api.date,
    id: api.Circuit.circuitId,
    circuit: api.Circuit.circuitName,
    locality: api.Circuit.Location.locality,
    country: api.Circuit.Location.country,
  };
}
export function raceResultMap(api: RawRaceResult): RaceResult {
  return {
    position: Number(api.position),
    grid: Number(api.grid),
    points: Number(api.points),
    laps: Number(api.laps),
    status: api.status,
    driver: driverMap(api.Driver),
    constructor: constructorMap(api.Constructor),
    time: api.Time?.time,
  };
}
