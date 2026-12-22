import { useQuery } from "@tanstack/react-query";
import { getConstructorStandings } from "../fetchApi";

export function useConstructorStandings(
  season: number | "current" = "current",
) {
  return useQuery({
    queryKey: ["constructorStandings", season],
    queryFn: () => getConstructorStandings(season),
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
}
