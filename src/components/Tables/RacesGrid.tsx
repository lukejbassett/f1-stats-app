import { useSeasonRaces } from "../../api/hooks/useSeasonRaces";
import { nationalityFlags } from "../../utils/flags";
import { RaceCard } from "../Cards/RaceCard";

type RacesGridProps = {
  season: number;
};

export function RacesGrid({ season }: RacesGridProps) {
  // isloading = no data + current request
  // ispending = no data
  const { data: races, isPending, isError } = useSeasonRaces(season);

  if (isPending) {
    return <p>Loading races…</p>;
  }
  if (isError) {
    return <p> error</p>;
  }
  return (
    <section className="mx-auto max-w-7xl">
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {races.map((r) => (
          <li key={r.round}>
            <RaceCard
              to={`/races/${r.season}/${r.round}`}
              round={r.round}
              name={r.name}
              locality={r.locality}
              country={r.country}
              flagCode={nationalityFlags[r.country]}
              date={r.date}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
