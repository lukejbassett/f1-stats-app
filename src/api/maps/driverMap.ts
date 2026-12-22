import type { Driver, DriverStandings } from "../../types/driver";
import type { RawDriver, RawDriverStandings } from "../../types/raw/rawDriver";
import { constructorMap } from "./constructorMap";

// Converts raw API responses into custom properties
export function driverMap(api: RawDriver): Driver {
  return {
    id: api.driverId,
    number: api.permanentNumber ? Number(api.permanentNumber) : null,
    code: api.code,
    fullName: `${api.givenName} ${api.familyName}`,
    birthday: new Date(api.dateOfBirth),
    nationality: api.nationality,
  };
}
export function DriverStandingsMap(api: RawDriverStandings): DriverStandings {
  return {
    position: Number(api.position),
    points: Number(api.points),
    wins: Number(api.wins),
    driver: driverMap(api.Driver),
    constructors: api.Constructors.map(constructorMap),
  };
}
