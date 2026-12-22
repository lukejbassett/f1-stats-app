import type {
  Constructor,
  ConstructorStandings,
} from "../../types/constructor";
import type {
  RawConstructor,
  RawConstructorStandings,
} from "../../types/raw/rawConstructor";

// Converts raw API responses into custom properties
export function constructorMap(api: RawConstructor): Constructor {
  return {
    id: api.constructorId,
    name: api.name,
    nationality: api.nationality,
    url: api.url,
  };
}
export function constructorStandingsMap(
  api: RawConstructorStandings,
): ConstructorStandings {
  return {
    position: Number(api.position),
    points: Number(api.points),
    wins: Number(api.wins),
    Constructor: constructorMap(api.Constructor),
  };
}
