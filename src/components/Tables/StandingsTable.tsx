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
    <div className="">
      <table className="text-left">
        <thead>
          <tr className="border-b-2 border-neutral-400">
            {columns.map((c) => (
              <th
                className={`pb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500`}
                key={c.label}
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
