// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { HeatmapCalendar } from "./heatmap-calendar.tsx";
import type { HeatmapDay } from "./heatmap-calendar.tsx";

afterEach(cleanup);

const day = (level: HeatmapDay["level"], label: string): HeatmapDay => ({ level, label });
// Week 1 starts on day 2 (null before); week 2 is full.
const weeks = [
  [null, null, day(1, "w1d3"), day(2, "w1d4")],
  [day(0, "w2d1"), day(1, "w2d2"), day(3, "w2d3"), day(4, "w2d4"), day(0, "w2d5"), day(0, "w2d6"), day(0, "w2d7")],
];

test("the caption is the label and the total renders", () => {
  render(<HeatmapCalendar label="Contributions" weeks={weeks} total="9 in 2 weeks" />);

  expect(screen.getByRole("table", { name: "Contributions" }).dataset["slot"]).toBe("heatmap-calendar-grid");
  expect(screen.getByText("9 in 2 weeks").dataset["slot"]).toBe("heatmap-calendar-total");
});

// One array of cells for each table row.
function rows(): HTMLElement[][] {
  return [...document.querySelectorAll("tr")].map((row) => [...row.querySelectorAll<HTMLElement>("td")]);
}

test("has 7 rows and one column per week, transposed", () => {
  render(<HeatmapCalendar label="c" weeks={weeks} />);

  expect(rows()).toHaveLength(7);
  // Week 2, day 3 lands in row 3, column 2.
  expect(rows()[2]?.map((cell) => cell.textContent)).toStrictEqual(["w1d3", "w2d3"]);
  expect(rows()[2]?.map((cell) => cell.dataset["level"])).toStrictEqual(["1", "3"]);
});

test("null and missing days are empty cells", () => {
  render(<HeatmapCalendar label="c" weeks={weeks} />);

  expect(rows()[0]?.[0]?.textContent).toBe("");
  expect(rows()[0]?.[0]?.dataset["level"]).toBeUndefined();
  expect(rows()[6]?.map((cell) => cell.textContent)).toStrictEqual(["", "w2d7"]);
});

test("cells follow the radius and the theme's heatmap colours", () => {
  render(<HeatmapCalendar label="c" weeks={weeks} />);
  const className = document.querySelector("td")?.className;

  expect(className).toContain("rounded-[min(2px,var(--radius))]");
  expect(className).toMatch(/data-\[level=0\]:bg-heatmap-0.*data-\[level=4\]:bg-heatmap-4/u);
});
