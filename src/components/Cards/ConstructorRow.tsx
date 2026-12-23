type ConstructorRowProps = {
  position: number;
  name: string;
  nationality: string;
  flagCode: string | undefined;
  drivers: string[];
  color: string;
  points: number;
};

export function ConstructorRow({
  position,
  name,
  nationality,
  flagCode,
  drivers,
  color,
  points,
}: ConstructorRowProps) {
  return (
    <tr className="border-b border-neutral-200 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50">
      <td className="w-16 py-4 pl-2">{position}</td>
      <td className="">
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ backgroundColor: color }}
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
      <td>{drivers.join(", ")}</td>
      <td className="text-right">{points ?? "-"}</td>
    </tr>
  );
}
