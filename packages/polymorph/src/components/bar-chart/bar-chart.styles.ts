// Full class names, so Tailwind sees them. Series colours cycle through the five chart colours.
const FILLS = ["fill-chart-1", "fill-chart-2", "fill-chart-3", "fill-chart-4", "fill-chart-5"] as const;

export const seriesFillClass = (index: number): string => FILLS[index % FILLS.length] ?? "";
