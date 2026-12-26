import { Link } from "react-router-dom";

type RaceCardProps = {
  to: string;
  round: number | string;
  name: string;
  locality: string;
  country: string;
  flagCode: string;
  date: string;
};

// handle race date, cant do time
function formatDate(date: string) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    // fixed timezone
    timeZone: "UTC",
  });
}

export function RaceCard({
  to,
  round,
  name,
  locality,
  country,
  flagCode,
  date,
}: RaceCardProps) {
  return (
    <Link
      to={to}
      className="flex h-56 flex-col overflow-hidden rounded-lg border-l-4 p-5 shadow-md transition hover:-translate-y-1"
    >
      <p className="text-xs font-semibold uppercase tracking-widest">
        Round {round}
      </p>
      <h2 className="mt-1 text-xl font-extrabold leading-tight">{name}</h2>
      <p className="mt-1 text-sm text-neutral-400">
        {locality}, {country}
      </p>
      <div className="mt-auto flex items-end justify-between">
        {flagCode ? (
          <span
            className={`fi fis fi-${flagCode} rounded-full text-2xl`}
            title={country}
          />
        ) : (
          <span className="text-xs text-neutral-500">{country}</span>
        )}
        <p className="text-sm font-semibold">{formatDate(date)}</p>
      </div>
    </Link>
  );
}
