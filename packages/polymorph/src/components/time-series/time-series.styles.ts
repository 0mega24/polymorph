import type { CSSProperties } from "react";

// Full class names, so Tailwind sees them. Series colours cycle through the five chart colours.
const STROKES = ["stroke-chart-1", "stroke-chart-2", "stroke-chart-3", "stroke-chart-4", "stroke-chart-5"] as const;
const FILLS = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"] as const;

export const seriesStroke = (index: number): string => STROKES[index % STROKES.length] ?? "";
export const seriesFill = (index: number): string => FILLS[index % FILLS.length] ?? "";

/** Places a part at `inline` percent from the start edge (it mirrors in right-to-left) and, if set, `top` percent down. */
export const place = (inline: number, top?: number): CSSProperties =>
  top === undefined ? { insetInlineStart: `${inline}%` } : { insetInlineStart: `${inline}%`, top: `${top}%` };
