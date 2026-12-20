// Pure maths for TimeSeries. The chart lives in one 100 x 100 space: x and y are percents, y grows downward.

export type Domain = readonly [number, number];

const MINUTE = 60_000;
const HOUR = 3_600_000;
const DAY = 86_400_000;
const MAX_TICKS = 5;
// oxlint-disable-next-line no-magic-numbers -- the fixed tick steps, in minutes
const MINUTE_STEPS = [1, 2, 5, 10, 15, 30];
// oxlint-disable-next-line no-magic-numbers -- the fixed tick steps, in hours
const HOUR_STEPS = [1, 2, 3, 6, 12];
// Each step is at most 2.5 times the one before it, so a range of 2 to 5 steps (3 to 5 ticks) always exists.
const STEPS = [...MINUTE_STEPS.map((count) => count * MINUTE), ...HOUR_STEPS.map((count) => count * HOUR), DAY];

/** Min and max of the non-null values and the threshold; a flat or empty input still gets a span. */
export function autoDomain(rows: readonly (readonly (number | null)[])[], threshold?: number): Domain {
  const numbers = rows.flat().filter((value) => value !== null);
  if (threshold !== undefined) {
    numbers.push(threshold);
  }
  if (numbers.length === 0) {
    return [0, 1];
  }
  const low = Math.min(...numbers);
  const high = Math.max(...numbers);
  return low === high ? [low - 1, high + 1] : [low, high];
}

const round = (value: number): number => Math.round(value * 100) / 100;

export function yPercent(value: number, [low, high]: Domain): number {
  return round(100 - Math.min(Math.max(((value - low) / (high - low)) * 100, 0), 100));
}

/** A single time sits at the right edge ("now"). */
export function xPercent(time: number, first: number, last: number): number {
  return first === last ? 100 : round(((time - first) / (last - first)) * 100);
}

/** `M` starts a run (after a null or at the start); a run of one point ends in `h0`, which a round cap draws as a dot. */
function command(values: readonly (number | null)[], index: number): readonly [string, string] {
  const start = (values[index - 1] ?? null) === null;
  const lone = start && (values[index + 1] ?? null) === null;
  return [start ? "M" : "L", lone ? "h0" : ""];
}

/** One `d` string for a series, with a gap at each null. */
export function linePath(times: readonly number[], values: readonly (number | null)[], domain: Domain): string {
  const [first = 0] = times;
  const last = times.at(-1) ?? 0;
  let path = "";
  for (const [index, value] of values.entries()) {
    const time = times[index];
    if (value !== null && time !== undefined) {
      const [move, tail] = command(values, index);
      path += `${move}${xPercent(time, first, last)} ${yPercent(value, domain)}${tail}`;
    }
  }
  return path;
}

/** Ticks at the last time and back in one fixed step, 3 to 5 of them for ranges from 2 minutes to 5 days. */
export function timeTicks(times: readonly number[]): number[] {
  const [first] = times;
  const last = times.at(-1);
  if (first === undefined || last === undefined) {
    return [];
  }
  const range = last - first;
  const step = STEPS.find((candidate) => range / candidate < MAX_TICKS) ?? DAY;
  const count = Math.min(Math.floor(range / step) + 1, MAX_TICKS);
  return Array.from({ length: count }, (_, back) => last - back * step).toReversed();
}

const AGE_UNITS: readonly (readonly [Intl.RelativeTimeFormatUnit, number])[] = [
  ["day", DAY],
  ["hour", HOUR],
  ["minute", MINUTE],
];

/** "now", "15 min. ago", "yesterday": counted from the last time of the data, never from the clock. */
export function formatAge(age: number, locale: string | undefined): string {
  const [unit, size] = AGE_UNITS.find(([, candidate]) => age > 0 && age % candidate === 0) ?? ["second", 1];
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto", style: "short" }).format(-age / size, unit);
}

/** Moves labels apart so neighbours are at least `gap` percent apart; the order of the input is kept. */
export function spreadLabels(positions: readonly number[], gap: number): number[] {
  const sorted = positions
    .map((position, index) => ({ position, index }))
    .toSorted((first, second) => first.position - second.position);
  // Push down from the top, then back up from the bottom edge, so the last label stays inside.
  for (const [rank, item] of sorted.entries()) {
    item.position = Math.max(item.position, (sorted[rank - 1]?.position ?? -Infinity) + gap);
  }
  for (const [rank, item] of [...sorted.entries()].toReversed()) {
    item.position = Math.min(item.position, (sorted[rank + 1]?.position ?? 100 + gap) - gap);
  }
  const result = positions.map(() => 0);
  for (const { position, index } of sorted) {
    result[index] = position;
  }
  return result;
}

/** The index whose time is closest to `time` (binary search); -1 for no times. */
export function nearestIndex(times: readonly number[], time: number): number {
  let low = 0;
  let high = times.length;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if ((times[mid] ?? Infinity) < time) {
      low = mid + 1;
    } else {
      high = mid;
    }
  }
  const before = Math.max(low - 1, 0);
  const after = Math.min(low, times.length - 1);
  if (after < 0) {
    return -1;
  }
  return time - (times[before] ?? 0) <= (times[after] ?? 0) - time ? before : after;
}

export function lastValue(values: readonly (number | null)[]): number | undefined {
  return values.findLast((value) => value !== null) ?? undefined;
}
