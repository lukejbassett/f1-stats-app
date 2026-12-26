import { useState } from "react";
import { RacesGrid } from "../components/Tables/RacesGrid";

const currentYear = new Date().getFullYear();
const seasons = Array.from(
  { length: currentYear - 1949 },
  (_, i) => currentYear - i,
);

export function Races() {
  const [season, setSeason] = useState(currentYear);

  return (
    <div className="min-h-screen bg-stone-100">
      <div className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-2">
          <select
            aria-label="Season"
            value={season}
            onChange={(e) => setSeason(Number(e.target.value))}
            className="py-2 text-sm font-bold text-neutral-900"
          >
            {seasons.map((year) => (
              <option key={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="mb-6 text-3xl font-extrabold uppercase text-neutral-900">
          {season} Calendar
        </h1>
        {/* page > race grid > race card > card info  */}
        <RacesGrid season={season} />
      </main>
    </div>
  );
}
