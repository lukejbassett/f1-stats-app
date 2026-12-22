import { useQuery } from "@tanstack/react-query";
import { getRaceResults } from "../fetchApi";

// enabled maybe needed later on
export function useRaceResults(
  season: number | "current",
  round: number,
  //   enabled = true,
) {
  return useQuery({
    queryKey: ["raceResults", season, round],
    queryFn: () => getRaceResults(season, round),
    // enabled,
    staleTime: 1000 * 60 * 60,
    refetchOnWindowFocus: false,
  });
}
