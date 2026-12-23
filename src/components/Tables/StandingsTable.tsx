import type { ReactNode } from "react";

type Column = { label: string };

export function StandingsTable({
  columns,
  children,
}: {
  columns: Column[];
  children: ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-lg bg-white p-6 shadow-sm">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b-2 border-neutral-400">
            {columns.map((c) => (
              <th
                key={c.label}
                className={`pb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500`}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
