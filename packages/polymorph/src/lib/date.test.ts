import { expect, test } from "vitest";

import {
  addDays,
  addMonths,
  addYears,
  endOfWeek,
  formatMediumDate,
  formatMediumRange,
  isIsoDate,
  monthGrid,
  parseIso,
  startOfWeek,
  toIso,
  weekdayNames,
} from "./date.ts";

test("monthGrid: February 2026 starts on a Sunday and has 6 weeks of 7 days", () => {
  const sunday = monthGrid("2026-02-14", 0);

  expect(sunday).toHaveLength(6);
  expect(sunday.every((week) => week.length === 7)).toBe(true);
  expect(sunday[0]?.[0]).toBe("2026-02-01");
  expect(sunday[5]?.[6]).toBe("2026-03-14");

  const monday = monthGrid("2026-02-14", 1);

  expect(monday[0]?.[0]).toBe("2026-01-26");
  expect(monday[5]?.[6]).toBe("2026-03-08");
});

test("monthGrid: a leap year has the 29th", () => {
  expect(monthGrid("2024-02-10", 1).flat()).toContain("2024-02-29");
  expect(monthGrid("2026-02-10", 1).flat()).not.toContain("2026-02-29");
});

test("addMonths clamps to the end of a short month", () => {
  expect(addMonths("2026-01-31", 1)).toBe("2026-02-28");
  expect(addMonths("2024-01-31", 1)).toBe("2024-02-29");
  expect(addMonths("2026-01-15", -1)).toBe("2025-12-15");
});

test("addDays and addYears", () => {
  expect(addDays("2026-02-28", 1)).toBe("2026-03-01");
  expect(addYears("2024-02-29", 1)).toBe("2025-02-28");
});

test("isIsoDate accepts real days only", () => {
  expect(isIsoDate("2026-02-28")).toBe(true);
  expect(isIsoDate("2024-02-29")).toBe(true);
  expect(isIsoDate("2026-02-30")).toBe(false);
  expect(isIsoDate("2026-2-3")).toBe(false);
  expect(isIsoDate("")).toBe(false);
  expect(isIsoDate("2026-13-01")).toBe(false);
});

test("startOfWeek and endOfWeek", () => {
  // 2026-02-11 is a Wednesday.
  expect(startOfWeek("2026-02-11", 0)).toBe("2026-02-08");
  expect(startOfWeek("2026-02-11", 1)).toBe("2026-02-09");
  expect(endOfWeek("2026-02-11", 0)).toBe("2026-02-14");
  expect(endOfWeek("2026-02-11", 1)).toBe("2026-02-15");
});

test("parseIso and toIso round trip", () => {
  expect(toIso(parseIso("0999-01-02"))).toBe("0999-01-02");
});

test("weekdayNames follow weekStartsOn", () => {
  const names = weekdayNames("en-US", 1);

  expect(names.map((name) => name.long)).toStrictEqual([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]);
  expect(names[0]?.short).toBe("Mon");
});

test("formatMediumDate gives the medium date of the locale", () => {
  expect(formatMediumDate("2025-03-12", "en-US")).toBe("Mar 12, 2025");
  expect(formatMediumDate("2025-03-12", "de-DE")).toBe("12.03.2025");
});

test("formatMediumRange joins the two days the way the locale does", () => {
  expect(formatMediumRange({ start: "2025-03-03", end: "2025-03-09" }, "en-US")).toBe("Mar 3\u2009–\u20099, 2025");
});
