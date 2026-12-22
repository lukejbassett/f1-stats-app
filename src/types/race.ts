import type { Constructor } from "./constructor";
import type { Driver } from "./driver";

// CUSTOM API HANDLING
export interface Race {
  season: number;
  round: number;
  name: string;
  date: string;
  id: string;
  circuit: string;
  locality: string;
  country: string;
}
export interface RaceResult {
  position: number;
  grid: number;
  points: number;
  laps: number;
  status: string;
  driver: Driver;
  constructor: Constructor;
  time?: string;
}
