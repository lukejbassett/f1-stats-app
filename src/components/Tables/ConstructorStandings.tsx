import { useMemo } from "react";
import { useConstructorStandings } from "../../api/hooks/useConstructorStandings";
import { useDriverStandings } from "../../api/hooks/useDriverStandings";
import { nationalityFlags } from "../../utils/flags";
import { getTeamColor } from "../../utils/teamColors";
import { StandingsTable } from "./StandingsTable";
import { ConstructorRow } from "../Cards/ConstructorRow";

const columns = [
  { label: "Pos." },
  { label: "Driver" },
  { label: "Nationality" },
  { label: "Team" },
  { label: "Pts." },
];

export function ConstructorStandings({
  season,
  limit,
}: {
  season?: number | "current";
  limit?: number;
}) {
  const {
    data: constructors = [],
    isLoading,
    error,
  } = useConstructorStandings(season);

  const { data: drivers = [], isLoading: loadingDrivers } =
    useDriverStandings(season);

  const driversOnTeam = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const d of drivers) {
      for (const c of d.constructors) {
        const list = map.get(c.id) ?? [];
        list.push(d.driver.fullName);
        map.set(c.id, list);
      }
    }
    return map;
  }, [drivers]);

  if (isLoading) {
    return <p>Loading</p>;
  }
  if (error) {
    return <p>Error</p>;
  }

  return (
    <StandingsTable columns={columns}>
      {(limit ? constructors.slice(0, limit) : constructors).map((c, index) => (
        <ConstructorRow
          key={c.Constructor.id}
          position={index + 1}
          name={c.Constructor.name}
          nationality={c.Constructor.nationality}
          flagCode={nationalityFlags[c.Constructor.nationality]}
          drivers={
            loadingDrivers ? [] : (driversOnTeam.get(c.Constructor.id) ?? [])
          }
          color={getTeamColor(c.Constructor.name)}
          points={c.points}
        />
      ))}
    </StandingsTable>
  );
}
