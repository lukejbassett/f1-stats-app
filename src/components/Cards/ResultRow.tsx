type ResultRowProps = {
  position: number;
  name: string;
  team: string;
  teamColor: string;
  grid: number;
  timeOrStatus: string;
  points: number;
};

export function ResultRow({
  position,
  name,
  team,
  teamColor,
  grid,
  timeOrStatus,
  points,
}: ResultRowProps) {
  return (
    <tr className="border-b border-neutral-200 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50">
      <td className="w-16 py-4 pl-2">{position}</td>

      <td className="py-4">
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: teamColor }}
          />
          <span>{name}</span>
        </div>
      </td>

      <td className="hidden py-4 md:table-cell">{team}</td>

      <td className="hidden py-4 tabular-nums sm:table-cell">{grid ?? "-"}</td>

      <td className="py-4 tabular-nums">{timeOrStatus ?? "-"}</td>

      <td className="py-4 pr-2 text-right tabular-nums">{points ?? 0}</td>
    </tr>
  );
}
