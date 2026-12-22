import { useQuery } from "@tanstack/react-query";
import { getSeasonRaces } from "../fetchApi";

export function useSeasonRaces(season: number | "current" = "current") {
  return useQuery({
    queryKey: ["seasonRaces", season],
    queryFn: () => getSeasonRaces(season),
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
}
