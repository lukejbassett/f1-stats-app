import { useQuery } from "@tanstack/react-query";
import { getDriverStandings } from "../fetchApi";

export function useDriverStandings(season: number | "current" = "current") {
  return useQuery({
    queryKey: ["driverStandings", season],
    queryFn: () => getDriverStandings(season),
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
}
