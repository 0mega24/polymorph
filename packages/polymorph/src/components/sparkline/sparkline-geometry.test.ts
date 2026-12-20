import { expect, test } from "vitest";

import { crossing } from "./sparkline-geometry.ts";

test("crossing interpolates x where a segment meets the threshold", () => {
  expect(crossing([0, 10], [30, 20], 15)).toStrictEqual([15, 15]);
  expect(crossing([30, 20], [0, 10], 12)).toStrictEqual([6, 12]);
});
