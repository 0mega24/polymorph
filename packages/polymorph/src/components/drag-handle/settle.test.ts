import { expect, test } from "vitest";

import { settle } from "./settle.ts";

const POINTS = [0.5, 1];

test("a slow release goes to the nearest point", () => {
  expect(settle(POINTS, 0.6, 0)).toBe(0.5);
  expect(settle(POINTS, 0.8, 0)).toBe(1);
});

test("a slow release closes more than 0.3 below the first point", () => {
  expect(settle(POINTS, 0.15, 0)).toBe("close");
  expect(settle(POINTS, 0.25, 0)).toBe(0.5);
});

test("a flick down goes one point lower", () => {
  expect(settle(POINTS, 0.95, 0.002)).toBe(0.5);
});

test("a flick down from the lowest point closes", () => {
  expect(settle(POINTS, 0.5, 0.002)).toBe("close");
});

test("a flick up never closes", () => {
  expect(settle(POINTS, 0.3, -0.002)).toBe(0.5);
});
