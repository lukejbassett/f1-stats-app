import { useDriverStandings } from "../../api/hooks/useDriverStandings";
import { nationalityFlags } from "../../utils/flags";
import { getTeamColor } from "../../utils/teamColors";
import { DriverRow } from "../Cards/DriverRow";
import { StandingsTable } from "./StandingsTable";

const columns = [
  { label: "Pos." },
  { label: "Driver" },
  { label: "Nationality" },
  { label: "Team" },
  { label: "Pts." },
];

export function DriverStandings({
  season,
  limit,
}: {
  season?: number | "current";
  limit?: number;
}) {
  const { data: drivers = [], isLoading, error } = useDriverStandings(season);

  if (isLoading) {
    return <p>Loading</p>;
  }
  if (error) {
    return <p>Error</p>;
  }

  return (
    <StandingsTable columns={columns}>
      {(limit ? drivers.slice(0, limit) : drivers).map((d, index) => {
        const team = d.constructors[0]?.name ?? "Unknown";
        return (
          <DriverRow
            key={d.driver.id}
            position={index + 1}
            name={d.driver.fullName}
            nationality={d.driver.nationality}
            flagCode={nationalityFlags[d.driver.nationality]}
            team={team}
            teamColor={getTeamColor(team)}
            points={d.points}
          />
        );
      })}
    </StandingsTable>
  );
}
