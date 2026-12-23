import { ConstructorStandings } from "../components/Tables/ConstructorStandings";
import { DriverStandings } from "../components/Tables/DriverStandings";

const season = 2026;

export function Standings() {
  return (
    <>
      <ConstructorStandings season={season} />
      <br />
      <DriverStandings season={season} />
    </>
  );
}
