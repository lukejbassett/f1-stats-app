import { Link, useParams } from "react-router-dom";
import { getTeamColor } from "../../utils/teamColors";
import { StandingsTable } from "./StandingsTable";
import { ResultRow } from "../Cards/ResultRow";
import { useRaceResults } from "../../api/hooks/useRaceResults";

const columns = [
  { label: "Pos." },
  { label: "Driver" },
  { label: "Team" },
  { label: "Grid" },
  { label: "Time / Status" },
  { label: "Pts." },
];

export default function RaceResults() {
  // useParams destructures season and round info
  const { season: seasonInfo, round: roundInfo } = useParams();
  const season = Number(seasonInfo);
  const round = Number(roundInfo);

  const { data: results, isLoading, isError } = useRaceResults(season, round);

  if (isLoading) {
    return (
      <p className="py-8 text-center text-neutral-500">Loading results…</p>
    );
  }

  if (isError) {
    return <p className="py-8 text-center">Couldn't load the results.</p>;
  }

  if (!results) {
    return (
      <p className="py-8 text-center text-neutral-500">
        No results available yet.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100">
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Link
          to="/races"
          className="mb-6 inline-flex items-center gap-1 text-sm font-semibold
                     text-neutral-500"
        >
          Back to races
        </Link>
        <StandingsTable columns={columns}>
          {results.map((r) => (
            <ResultRow
              key={r.driver.id}
              position={r.position}
              name={r.driver.fullName}
              team={r.constructor.name}
              teamColor={getTeamColor(r.constructor.name)}
              grid={r.grid}
              timeOrStatus={r.time ?? r.status}
              points={r.points}
            />
          ))}
        </StandingsTable>
      </main>
    </div>
  );
}
