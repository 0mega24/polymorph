import { expect, test } from "vitest";

import { clampValue, meterRegion } from "./radial-meter-region.ts";

const base = { min: 0, max: 100 };

test("defaults: low is min, high is max, optimum is the middle, so every value is optimum", () => {
  expect(meterRegion(0, base)).toBe("optimum");
  expect(meterRegion(50, base)).toBe("optimum");
  expect(meterRegion(100, base)).toBe("optimum");
});

test.each([
  [10, "suboptimum"],
  [20, "optimum"],
  [80, "optimum"],
  [90, "suboptimum"],
] as const)("optimum inside [low, high]: %s is %s", (value, region) => {
  expect(meterRegion(value, { ...base, low: 20, high: 80, optimum: 50 })).toBe(region);
});

test.each([
  [10, "optimum"],
  [20, "optimum"],
  [50, "suboptimum"],
  [80, "suboptimum"],
  [90, "even-less-good"],
] as const)("optimum below low: %s is %s", (value, region) => {
  expect(meterRegion(value, { ...base, low: 20, high: 80, optimum: 5 })).toBe(region);
});

test.each([
  [90, "optimum"],
  [80, "optimum"],
  [50, "suboptimum"],
  [20, "suboptimum"],
  [10, "even-less-good"],
] as const)("optimum above high: %s is %s", (value, region) => {
  expect(meterRegion(value, { ...base, low: 20, high: 80, optimum: 95 })).toBe(region);
});

test("low, high and optimum are clamped into range, high not below low", () => {
  expect(meterRegion(50, { ...base, low: -10, high: 500, optimum: 1000 })).toBe("optimum");
  // high 10 is raised to low 60; optimum 0 < low, so 70 > high is even-less-good.
  expect(meterRegion(70, { ...base, low: 60, high: 10, optimum: 0 })).toBe("even-less-good");
});

test("a value out of range counts as the nearest end", () => {
  const options = { ...base, low: 20, high: 80, optimum: 5 };

  expect(meterRegion(-50, options)).toBe("optimum");
  expect(meterRegion(500, options)).toBe("even-less-good");
});

test("max below min acts as max = min", () => {
  expect(meterRegion(5, { min: 10, max: 0 })).toBe("optimum");
  expect(clampValue(5, 10, 0)).toBe(10);
});

test("clampValue limits the value to [min, max]", () => {
  expect(clampValue(-1, 0, 10)).toBe(0);
  expect(clampValue(5, 0, 10)).toBe(5);
  expect(clampValue(11, 0, 10)).toBe(10);
});
