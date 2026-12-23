const teamColors: Record<string, string> = {
  mercedes: "#0a8f7a",
  ferrari: "#b3001b",
  "red bull": "#1b2a5e",
  mclaren: "#d96a00",
  "aston martin": "#00594f",
  alpine: "#0a5ab8",
  williams: "#1a6fd1",
  haas: "#5b5f66",
  "racing bulls": "#3b5bdb",
  audi: "#8c1d2f",
  sauber: "#8c1d2f",
  cadillac: "#2b2b2f",
};

export function getTeamColor(teamName: string | undefined): string {
  const name = (teamName ?? "").toLowerCase();
  for (const [key, color] of Object.entries(teamColors)) {
    if (name.includes(key)) return color;
  }
  return "#262626";
}
