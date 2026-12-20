import { expect, test } from "vitest";

import { aboveLimit, barScale, endPositions, groupedColumns, stackedColumns } from "./bar-chart-scale.ts";

const SCALE = [0, 100] as const;

const ticksOf = (rows: Parameters<typeof barScale>[0], stacked: boolean, limits = {}) =>
  barScale(rows, stacked, limits).ticks;

test("ticks cover the highest value, or the highest stack, and the threshold", () => {
  expect(ticksOf([[1, 340, null]], false)).toStrictEqual([0, 100, 200, 300, 400]);
  expect(
    ticksOf(
      [
        [100, 100],
        [100, 50],
      ],
      true,
    ),
  ).toStrictEqual([0, 50, 100, 150, 200]);
  expect(ticksOf([[10]], false, { threshold: 90 })).toStrictEqual([0, 25, 50, 75, 100]);
  expect(ticksOf([[10]], false, { domain: [0, 340], threshold: 90 })).toStrictEqual([0, 100, 200, 300, 400]);
});

test("no data still has a scale", () => {
  expect(ticksOf([[null]], false)).toStrictEqual([0, 0.25, 0.5, 0.75, 1]);
  expect(ticksOf([], false)).toStrictEqual([0, 0.25, 0.5, 0.75, 1]);
});

test("the scale spans the ticks, and a threshold outside it is left out", () => {
  expect(barScale([[10]], false, { domain: [0, 340], threshold: 90 })).toMatchObject({ scale: [0, 400], limit: 90 });
  expect(barScale([[10]], false, { domain: [0, 1], threshold: 5 }).limit).toBeUndefined();
});

test("grouped: each series has a slot in the middle 80% of its band; null leaves the slot empty", () => {
  const columns = groupedColumns(
    [
      [50, 100],
      [null, 25],
    ],
    2,
    SCALE,
  );

  expect(columns).toHaveLength(3);
  expect(columns[0]?.x).toBeCloseTo(5);
  expect(columns[0]?.width).toBeCloseTo(20);
  expect(columns[0]?.top).toBe(50);
  expect(columns[0]?.rects[0]).toMatchObject({ series: 0, y: 50, height: 50 });
  // Category 1 starts at 50; its second slot follows the first.
  expect(columns[1]?.x).toBeCloseTo(55);
  expect(columns[2]?.x).toBeCloseTo(75);
  expect(columns[2]?.rects[0]).toMatchObject({ series: 1, y: 75, height: 25 });
});

test("stacked: one column; a segment ends where the one above it starts; null is skipped", () => {
  const columns = stackedColumns(
    [
      [20, 10],
      [null, 30],
      [30, 10],
    ],
    2,
    SCALE,
  );

  expect(columns).toHaveLength(2);
  expect(columns[0]?.width).toBeCloseTo(40);
  expect(columns[0]?.top).toBe(50);
  expect(columns[0]?.rects.map(({ series }) => series)).toStrictEqual([0, 2]);

  expect(columns[0]?.rects[0]).toMatchObject({ y: 80, height: 20 });
  expect(columns[0]?.rects[1]).toMatchObject({ y: 50, height: 30 });
  expect(columns[1]?.top).toBe(50);
});

test("an empty category has no column", () => {
  expect(stackedColumns([[null, 5]], 2, SCALE)).toHaveLength(1);
  expect(groupedColumns([[null, 5]], 2, SCALE)).toHaveLength(1);
});

test("the part above a limit is cut from the rect top; a rect below it has none", () => {
  expect(aboveLimit({ series: 0, x: 0, y: 20, width: 5, height: 80 }, 60)).toMatchObject({ y: 20, height: 40 });
  expect(aboveLimit({ series: 0, x: 0, y: 20, width: 5, height: 20 }, 60)).toMatchObject({ y: 20, height: 20 });
  expect(aboveLimit({ series: 0, x: 0, y: 70, width: 5, height: 30 }, 60)).toBeUndefined();
});

test("end labels sit at the bar top (grouped), the segment middle (stacked) or the bottom (null)", () => {
  const rows = [
    [0, 40],
    [0, 20],
    [0, null],
  ];

  expect(endPositions(rows, false, SCALE)).toStrictEqual([60, 80, 100]);
  expect(endPositions(rows, true, SCALE)).toStrictEqual([80, 50, 100]);
});
