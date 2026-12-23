type DriverRowProps = {
  position: number;
  name: string;
  nationality: string;
  flagCode: string | undefined;
  team: string;
  teamColor: string;
  points: number;
};

export function DriverRow({
  position,
  name,
  nationality,
  flagCode,
  team,
  teamColor,
  points,
}: DriverRowProps) {
  return (
    <tr className="border-b border-neutral-200 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50">
      <td className="w-16 py-4 pl-2">{position}</td>
      <td>
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: teamColor }}
          ></span>
          <span>{name}</span>
        </div>
      </td>
      <td className="hidden py-4 sm:table-cell">
        <div className="flex items-center gap-2">
          {flagCode && (
            <span className={`fi fis fi-${flagCode} rounded-full`} />
          )}
          <span>{nationality}</span>
        </div>
      </td>
      <td>{team}</td>
      <td className="text-left">{points ?? "-"}</td>
    </tr>
  );
}
