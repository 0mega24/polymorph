export const WIDTH = 120;
export const HEIGHT = 30;
const PAD = 3;

export type Point = readonly [number, number];
type Range = readonly [number, number];

export type SparklineShapes = {
  /** One polyline per run of samples. */
  lines: readonly (readonly Point[])[];
  /** Runs of one sample, which a polyline cannot show. */
  dots: readonly Point[];
  bands: readonly (readonly Point[])[];
  /** Pieces of the lines strictly above the threshold. */
  above: readonly (readonly Point[])[];
  thresholdY: number | undefined;
  last: Point | undefined;
  lastAbove: boolean;
};

export type SparklineData = {
  points: readonly (number | null)[];
  band: readonly (Range | null)[] | undefined;
  domain: Range | undefined;
  threshold: number | undefined;
};

/** Where the segment a-b meets the horizontal line y. */
export function crossing(a: Point, b: Point, y: number): Point {
  return [a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]), y];
}

// null, NaN and Infinity cannot be drawn: all are gaps, and none of them reaches the scale.
const finite = (value: unknown): value is number => Number.isFinite(value);

function runsOf<Item>(items: readonly (Item | null)[], project: (item: Item, index: number) => Point): Point[][] {
  const runs: Point[][] = [];
  let current: Point[] = [];
  for (const [index, item] of items.entries()) {
    // A band range is a gap when either end is.
    if (item === null || ![item].flat().every((value) => finite(value))) {
      current = [];
    } else {
      if (current.length === 0) {
        runs.push(current);
      }
      current.push(project(item, index));
    }
  }
  return runs;
}

// Walk the run once; a piece opens where the line rises over y and closes where it falls back.
function piecesAbove(run: readonly Point[], y: number): Point[][] {
  const above = (point: Point): boolean => point[1] < y;
  const pieces: Point[][] = [];
  let current: Point[] = [];
  for (const [index, b] of run.entries()) {
    const a = run[index - 1] ?? b;
    const cross = above(a) === above(b) ? [] : [crossing(a, b, y)];
    if (above(b)) {
      if (cross.length > 0 || index === 0) {
        current = [...cross];
        pieces.push(current);
      }
      current.push(b);
    } else {
      current.push(...cross);
    }
  }
  return pieces.filter((piece) => piece.length > 1);
}

function extent(data: SparklineData): Range {
  if (data.domain !== undefined) {
    return data.domain;
  }
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  // A loop, not Math.min(...values): a spread passes each value as an argument and overflows on long series.
  // The threshold counts too, so its hairline is not clamped onto the highest point.
  for (const value of [data.points, data.band, data.threshold].flat(2 /* the two ends of each band range */)) {
    if (finite(value)) {
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  }
  return [min, max];
}

function toPolygons(tops: readonly (readonly Point[])[], bottoms: readonly (readonly Point[])[]): Point[][] {
  const polygons: Point[][] = [];
  for (const [index, top] of tops.entries()) {
    polygons.push([...top, ...(bottoms[index] ?? []).toReversed()]);
  }
  return polygons;
}

/** Turns the data into drawable coordinates in the 120 x 30 box. Server-safe: no state, no ids. */
export function sparklineShapes(data: SparklineData): SparklineShapes {
  const [min, max] = extent(data);
  const span = max - min;
  const step = data.points.length > 1 ? WIDTH / (data.points.length - 1) : 0;
  const x = (index: number): number => Math.min(Math.max(index * step, PAD), WIDTH - PAD);
  const y = (value: number): number =>
    span === 0 ? HEIGHT / 2 : HEIGHT - PAD - ((Math.min(Math.max(value, min), max) - min) / span) * (HEIGHT - PAD * 2);

  const runs = runsOf(data.points, (value, index) => [x(index), y(value)]);
  const band = data.band ?? [];
  const tops = runsOf(band, ([, high], index) => [x(index), y(high)]);
  const bottoms = runsOf(band, ([low], index) => [x(index), y(low)]);
  const thresholdY = finite(data.threshold) ? y(data.threshold) : undefined;
  const last = finite(data.points.at(-1)) ? runs.at(-1)?.at(-1) : undefined;
  const lines = runs.filter((run) => run.length > 1);
  return {
    lines,
    dots: runs
      .filter((run) => run.length === 1)
      .flat()
      .filter((point) => point !== last),
    bands: toPolygons(tops, bottoms),
    above: thresholdY === undefined ? [] : lines.flatMap((run) => piecesAbove(run, thresholdY)),
    thresholdY,
    last,
    lastAbove: thresholdY !== undefined && last !== undefined && last[1] < thresholdY,
  };
}
