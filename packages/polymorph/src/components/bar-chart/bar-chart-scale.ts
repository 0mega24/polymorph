// Pure maths for BarChart. The plot is one 100 x 100 space: x and y are percents, y grows downward.
import { extent, isValue, niceTicks, yPercent } from "../time-series/time-series-scale.ts";
import type { Domain } from "../time-series/time-series-scale.ts";

type Rows = readonly (readonly (number | null)[])[];

/** One bar or one segment of a stack. `series` picks its colour. */
export type Rect = { series: number; x: number; y: number; width: number; height: number };

/** What the cap and the threshold test: the whole bar (grouped) or the whole stack (stacked), with its rects. */
export type Column = { x: number; width: number; top: number; rects: Rect[] };

// The bars fill this share of a category band; the rest is the gap between neighbours.
const BAND_FILL = 0.8;

function stackTotals(rows: Rows): number[] {
  const sums: number[] = [];
  for (const values of rows) {
    for (const [category, value] of values.entries()) {
      sums[category] = (sums[category] ?? 0) + (isValue(value) ? value : 0);
    }
  }
  return sums;
}

const inside = (value: number | undefined, [low, high]: Domain): boolean =>
  value !== undefined && value >= low && value <= high;

type Limits = { domain?: Domain | undefined; threshold?: number | undefined };

/**
 * The ticks (from 0 to the highest bar or stack and the threshold, unless a domain is fixed), the scale they span
 * and the threshold. A threshold outside the scale would sit on the edge at a false place: it is left out.
 */
export function barScale(
  rows: Rows,
  stacked: boolean,
  { domain, threshold }: Limits,
): { ticks: number[]; scale: Domain; limit: number | undefined } {
  const top = extent([...(stacked ? stackTotals(rows) : rows.flat()), threshold ?? null])?.[1] ?? 0;
  const ticks = niceTicks(domain ?? [0, top]);
  const scale: Domain = [ticks[0] ?? 0, ticks.at(-1) ?? 1];
  return { ticks, scale, limit: inside(threshold, scale) ? threshold : undefined };
}

/** One bar for each real value, side by side in the band; a null keeps its slot empty. */
export function groupedColumns(rows: Rows, count: number, scale: Domain): Column[] {
  const band = 100 / count;
  const width = (band * BAND_FILL) / rows.length;
  return Array.from({ length: count }, (_, category) =>
    rows.flatMap((values, series) => {
      const value = values[category];
      if (!isValue(value)) {
        return [];
      }
      const x = category * band + (band * (1 - BAND_FILL)) / 2 + series * width;
      const y = yPercent(value, scale);
      return [{ x, width, top: y, rects: [{ series, x, y, width, height: 100 - y }] }];
    }),
  ).flat();
}

/** One column for each category with a real value: segments in series order from the bottom. */
export function stackedColumns(rows: Rows, count: number, scale: Domain): Column[] {
  const band = 100 / count;
  const width = band * BAND_FILL;
  return Array.from({ length: count }, (_, category) => {
    const x = category * band + (band * (1 - BAND_FILL)) / 2;
    const rects: Rect[] = [];
    let sum = 0;
    for (const [series, values] of rows.entries()) {
      const value = values[category];
      if (isValue(value)) {
        const bottom = yPercent(sum, scale);
        sum += value;
        const y = yPercent(sum, scale);
        rects.push({ series, x, y, width, height: bottom - y });
      }
    }
    return rects.length === 0 ? [] : [{ x, width, top: yPercent(sum, scale), rects }];
  }).flat();
}

/** The part of a rect above a limit line (both in y percent), if any. */
export function aboveLimit(rect: Rect, limit: number): Rect | undefined {
  const bottom = Math.min(rect.y + rect.height, limit);
  return rect.y < bottom ? { ...rect, height: bottom - rect.y } : undefined;
}

/** The y percent of each series' end label: its bar top, or the middle of its segment; the bottom for a null. */
export function endPositions(rows: Rows, stacked: boolean, scale: Domain): number[] {
  let sum = 0;
  return rows.map((values) => {
    const value = values.at(-1);
    if (!isValue(value)) {
      return 100;
    }
    const position = stacked ? yPercent(sum + value / 2, scale) : yPercent(value, scale);
    sum += value;
    return position;
  });
}
