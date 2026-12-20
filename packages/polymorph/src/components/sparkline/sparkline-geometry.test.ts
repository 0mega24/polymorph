import { expect, test } from "vitest";

import { crossing, sparklineShapes } from "./sparkline-geometry.ts";

test("crossing interpolates x where a segment meets the threshold", () => {
  expect(crossing([0, 10], [30, 20], 15)).toStrictEqual([15, 15]);
  expect(crossing([30, 20], [0, 10], 12)).toStrictEqual([6, 12]);
});

const none = { band: undefined, domain: undefined, threshold: undefined };

// A spread into Math.min passes every value as an argument, which overflows the call stack on long series.
test("a long series does not overflow the stack", () => {
  const points = Array.from({ length: 200_000 }, (_, index) => index % 100);

  expect(sparklineShapes({ ...none, points }).lines).toHaveLength(1);
});

// NaN and Infinity cannot be drawn: they are missed samples, and they do not move the scale or the threshold.
test("non-finite values are gaps and leave the scale alone", () => {
  const shape = sparklineShapes({
    points: [0, Number.NaN, 10, 10, Number.POSITIVE_INFINITY],
    band: [[0, Number.NaN], null, [0, 10], [0, 10], null],
    domain: undefined,
    threshold: 5,
  });

  expect(shape.thresholdY).toBe(15);
  expect(shape.lines).toHaveLength(1);
  expect(shape.dots).toHaveLength(1);
  expect(shape.bands).toHaveLength(1);
  expect(shape.last).toBeUndefined();
  expect(
    [shape.lines, shape.dots, shape.bands]
      .flat(3 /* runs, points, coordinates */)
      .every((value) => Number.isFinite(value)),
  ).toBe(true);
  expect(sparklineShapes({ ...none, points: [1, 2], threshold: Number.NaN }).thresholdY).toBeUndefined();
});
