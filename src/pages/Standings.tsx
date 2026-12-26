import { ConstructorStandings } from "../components/Tables/ConstructorStandings";
import { DriverStandings } from "../components/Tables/DriverStandings";
import { SeasonController } from "../components/SeasonController";
import { useState } from "react";

// switch between tables id value (the tab)
type TabId = "drivers" | "teams";
const tabs: { id: TabId; label: string }[] = [
  { id: "drivers", label: "Drivers" },
  { id: "teams", label: "Teams" },
];

export function Standings() {
  const currentYear = new Date().getFullYear();
  const seasons = Array.from(
    { length: currentYear - 1949 },
    (_, i) => currentYear - i,
  );

  const [tab, setTab] = useState<TabId>("drivers");
  const [season, setSeason] = useState<number>(currentYear);

  return (
    <>
      <div className="min-h-screen bg-stone-100">
        <SeasonController tabs={tabs} active={tab} onChange={setTab}>
          <select
            value={season}
            onChange={(e) => setSeason(Number(e.target.value))}
            className="rounded-md bg-transparent py-2 pr-2 text-sm font-bold text-neutral-900"
          >
            {seasons.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </SeasonController>
        <main className="mx-auto max-w-6xl px-6 py-10">
          <h1 className="mb-6 text-3xl font-extrabold uppercase text-neutral-900">
            {season}{" "}
            {tab === "drivers"
              ? "Drivers' Standings"
              : "Constructors' Standings"}
          </h1>
          {tab === "drivers" ? (
            <DriverStandings season={season} />
          ) : (
            <ConstructorStandings season={season} />
          )}
        </main>
      </div>
    </>
  );
}
