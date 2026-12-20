import { expect, test } from "vitest";

import {
  autoDomain,
  formatAge,
  lastValue,
  linePath,
  nearestIndex,
  niceTicks,
  spreadLabels,
  timeTicks,
  xPercent,
  yPercent,
} from "./time-series-scale.ts";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;

test("the auto domain ignores null and includes the threshold", () => {
  expect(autoDomain([[null, 2, 5], [null]])).toStrictEqual([2, 5]);
  expect(autoDomain([[2, 5]], 9)).toStrictEqual([2, 9]);
  expect(autoDomain([[2, 5]], 1)).toStrictEqual([1, 5]);
});

test("an empty or flat domain still has a span", () => {
  expect(autoDomain([])).toStrictEqual([0, 1]);

  const [low, high] = autoDomain([[4, 4]]);

  expect(high - low).toBeGreaterThan(0);
  expect(yPercent(4, [low, high])).toBe(50);
});

test("y runs from the bottom up and clamps to the domain", () => {
  expect(yPercent(0, [0, 10])).toBe(100);
  expect(yPercent(10, [0, 10])).toBe(0);
  expect(yPercent(99, [0, 10])).toBe(0);
  expect(yPercent(-5, [0, 10])).toBe(100);
});

test("x is the share of the time range, and 100 for a single time", () => {
  expect(xPercent(150, 100, 200)).toBe(50);
  expect(xPercent(100, 100, 100)).toBe(100);
});

test("the path starts a new subpath after a gap", () => {
  const path = linePath([0, 10, 20, 30], [0, null, 5, 10], [0, 10]);

  expect(path).toBe("M0 100h0M66.67 50L100 0");
});

test("a lone point is a zero-length segment", () => {
  expect(linePath([0, 10, 20], [null, 5, null], [0, 10])).toBe("M50 50h0");
  expect(linePath([0, 10, 20], [1, null, 5], [0, 10])).toBe("M0 90h0M100 50h0");
});

test("the path of no data is empty", () => {
  expect(linePath([], [], [0, 1])).toBe("");
  expect(linePath([1, 2], [null, null], [0, 1])).toBe("");
});

test("ticks are 3 to 5 and end at the last time", () => {
  for (const minutes of [5, 10, 30, 60, 180, 360, 720, 1440]) {
    const last = 1_000_000_000;
    const ticks = timeTicks([last - minutes * MINUTE, last]);

    expect(ticks.length).toBeGreaterThanOrEqual(3);
    expect(ticks.length).toBeLessThanOrEqual(5);
    expect(ticks.at(-1)).toBe(last);
    expect(ticks[0]).toBeGreaterThanOrEqual(last - minutes * MINUTE);
  }
});

test("a one-hour range ticks every 15 minutes", () => {
  expect(timeTicks([0, HOUR])).toStrictEqual([0, 15 * MINUTE, 30 * MINUTE, 45 * MINUTE, HOUR]);
});

test("no times, no ticks; one time, one tick; a huge range keeps 5", () => {
  expect(timeTicks([])).toStrictEqual([]);
  expect(timeTicks([7])).toStrictEqual([7]);
  expect(timeTicks([0, 400 * 24 * HOUR])).toHaveLength(5);
});

test("the age text counts back from the last time", () => {
  expect(formatAge(0, "en")).toBe("now");
  expect(formatAge(15 * MINUTE, "en")).toBe("15 min. ago");
  expect(formatAge(3 * HOUR, "en")).toBe("3 hr. ago");
  expect(formatAge(24 * HOUR, "en")).toBe("yesterday");
});

test("labels keep a minimum gap and stay in the original order", () => {
  const spread = spreadLabels([50, 51, 52, 10], 10);

  expect(spread[3]).toBe(10);
  expect(spread.slice(0, 3)).toStrictEqual([50, 60, 70]);
});

test("labels near the bottom are pushed back up", () => {
  expect(spreadLabels([100, 99, 98], 10)).toStrictEqual([100, 90, 80]);
});

test("a label needs no move when there is room", () => {
  expect(spreadLabels([5, 40, 90], 10)).toStrictEqual([5, 40, 90]);
  expect(spreadLabels([], 10)).toStrictEqual([]);
});

test("the nearest index is found by time", () => {
  const times = [0, 10, 20, 100];

  expect(nearestIndex(times, -5)).toBe(0);
  expect(nearestIndex(times, 4)).toBe(0);
  expect(nearestIndex(times, 6)).toBe(1);
  expect(nearestIndex(times, 20)).toBe(2);
  expect(nearestIndex(times, 70)).toBe(3);
  expect(nearestIndex(times, 500)).toBe(3);
  expect(nearestIndex([], 5)).toBe(-1);
  expect(nearestIndex([42], 5)).toBe(0);
});

test("the last value skips trailing nulls", () => {
  expect(lastValue([1, 2, null])).toBe(2);
  expect(lastValue([null])).toBeUndefined();
  expect(lastValue([])).toBeUndefined();
});

test("the auto domain of many values does not overflow the call stack", () => {
  const many = Array.from({ length: 300_000 }, (_, index) => index % 7);

  expect(autoDomain([many])).toStrictEqual([0, 6]);
});

test("a NaN or an Infinity is a gap, like null", () => {
  expect(autoDomain([[1, Number.NaN, 3, Infinity]])).toStrictEqual([1, 3]);
  expect(linePath([0, 1, 2], [0, Number.NaN, 1], [0, 1])).toBe("M0 100h0M100 0h0");
  expect(lastValue([1, Number.NaN])).toBe(1);
});

test("ranges over 5 days and under 2 minutes still get 3 to 5 ticks across the whole range", () => {
  for (const range of [30 * 24 * HOUR, 90 * 24 * HOUR, 30_000, 60_000]) {
    const ticks = timeTicks([0, range]);

    expect(ticks.length).toBeGreaterThanOrEqual(3);
    expect(ticks.length).toBeLessThanOrEqual(5);
    expect(ticks[0]).toBeLessThanOrEqual(range / 2);
  }
});

test("ages of seconds and weeks", () => {
  expect(formatAge(30_000, "en")).toBe("30 sec. ago");
  expect(formatAge(14 * 24 * HOUR, "en")).toBe("2 wk. ago");
});

test("a fixed flat domain puts values in the middle", () => {
  expect(yPercent(5, [5, 5])).toBe(50);
});

test("many labels share the height and stay inside the plot", () => {
  const tops = spreadLabels(
    Array.from({ length: 10 }, () => 50),
    12,
  );

  expect(Math.min(...tops)).toBeGreaterThanOrEqual(0);
  expect(Math.max(...tops)).toBeLessThanOrEqual(100);
});

test("nice ticks are round and even", () => {
  expect(niceTicks([0, 1])).toStrictEqual([0, 0.25, 0.5, 0.75, 1]);
  expect(niceTicks([0, 0.93])).toStrictEqual([0, 0.25, 0.5, 0.75, 1]);
  expect(niceTicks([0, 340])).toStrictEqual([0, 100, 200, 300, 400]);
  expect(niceTicks([0, 7])).toStrictEqual([0, 2, 4, 6, 8]);
});

test("a flat domain still gets ticks around it", () => {
  const ticks = niceTicks([5, 5]);

  expect(ticks.length).toBeGreaterThanOrEqual(3);
  expect(ticks[0]).toBeLessThanOrEqual(5);
  expect(ticks.at(-1)).toBeGreaterThanOrEqual(5);
});

test("nice ticks hold for many spans: 3 to 5, cover the domain, even steps", () => {
  let seed = 7;
  const random = (): number => {
    seed = (seed * 16_807) % 2_147_483_647;
    return seed / 2_147_483_647;
  };
  for (let run = 0; run < 500; run += 1) {
    const low = (random() - 0.3) * 10 ** Math.floor(random() * 8 - 3);
    const high = low + random() * 10 ** Math.floor(random() * 8 - 3);
    const ticks = niceTicks([low, high]);
    const steps = Array.from(
      { length: ticks.length - 1 },
      (_, index) => Number(ticks[index + 1]) - Number(ticks[index]),
    );

    expect(ticks.length).toBeGreaterThanOrEqual(3);
    expect(ticks.length).toBeLessThanOrEqual(5);
    expect(ticks[0]).toBeLessThanOrEqual(low);
    expect(ticks.at(-1)).toBeGreaterThanOrEqual(high);
    expect(Math.max(...steps) - Math.min(...steps)).toBeLessThan(Math.abs(Number(steps[0])) * 1e-6);
  }
});
