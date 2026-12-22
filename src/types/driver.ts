import type { Constructor } from "./constructor";

// CUSTOM API HANDLING
export interface Driver {
  id: string;
  fullName: string;
  number?: number | null;
  code?: string | null;
  birthday: Date;
  nationality: string;
}
export interface DriverStandings {
  position: number;
  points: number;
  wins: number;
  driver: Driver;
  constructors: Constructor[];
}
