// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { BarChart } from "./bar-chart.tsx";

afterEach(cleanup);

const categories = ["Mon", "Tue", "Wed", "Thu"];
const web = { name: "Web", values: [0.2, 0.5, null, 0.9] };
const api = { name: "API", values: [0.1, 0.3, 0.4, 0.6] };

function chart(props: Partial<Parameters<typeof BarChart>[0]> = {}) {
  return render(
    <BarChart
      label="Load by day"
      categories={categories}
      series={[web, api]}
      domain={[0, 1]}
      format={{ style: "percent" }}
      locale="en"
      {...props}
    />,
  );
}

const hidden = (container: HTMLElement) =>
  [...container.querySelectorAll('[data-slot="bar-chart-category"]')].map((node) => node.className.includes("hidden"));
const slots = (container: HTMLElement, slot: string) => [
  ...container.querySelectorAll(`[data-slot="bar-chart-${slot}"]`),
];

test("grouped draws one rect for each real value; a null draws none and the table says no data", () => {
  const { container } = chart();

  expect(slots(container, "bar")).toHaveLength(7);

  const cells = [...container.querySelectorAll("tbody tr:nth-child(3) td")].map((cell) => cell.textContent);

  expect(cells).toStrictEqual(["no data", "40%"]);
});

test("noData sets the word for a missing value", () => {
  const { container } = chart({ noData: "keine Daten" });

  expect(container.querySelector("tbody tr:nth-child(3) td")?.textContent).toBe("keine Daten");
});

test("stacked puts the second segment on the first", () => {
  const { container } = chart({ stacked: true, series: [api, { name: "Web", values: [0.2, 0.2, 0.2, 0.2] }] });
  const bars = slots(container, "bar");

  expect(bars).toHaveLength(8);

  const attr = (index: number, name: string) => Number(bars[index]?.getAttribute(name));

  expect(attr(1, "y") + attr(1, "height")).toBeCloseTo(attr(0, "y"));
});

test("colours cycle through the five chart colours", () => {
  const many = Array.from({ length: 6 }, (_, index) => ({ name: `S${index}`, values: [1, 1, 1, 1] }));
  const { container } = chart({ series: many });
  const bars = slots(container, "bar");

  expect(bars[0]?.getAttribute("class")).toContain("fill-chart-1");
  expect(bars[4]?.getAttribute("class")).toContain("fill-chart-5");
  expect(bars[5]?.getAttribute("class")).toContain("fill-chart-1");
});

test("the y axis shows the nice ticks, formatted, from the bottom up", () => {
  const { container } = render(
    <BarChart label="Load" categories={categories} series={[web, api]} format={{ style: "percent" }} locale="en" />,
  );
  const axis = container.querySelector('[data-slot="bar-chart-y-axis"]');

  expect(axis?.className).toContain("flex-col-reverse");
  expect(axis?.textContent).toBe("0%25%50%75%100%");
});

test("a threshold draws a hairline, its label, a signal rect only above it and a cap only on tall bars", () => {
  const { container } = chart({ threshold: 0.45 });

  expect(slots(container, "threshold")[0]?.textContent).toBe("45%");
  expect(slots(container, "threshold-line")).toHaveLength(1);
  // Web 0.5 and 0.9, API 0.6.
  expect(slots(container, "bar-signal")).toHaveLength(3);
  expect(slots(container, "bar-signal")[0]?.getAttribute("class")).toContain("fill-signal");
  expect(slots(container, "cap")).toHaveLength(3);
});

test("a stacked cap marks the stack, not each segment", () => {
  const { container } = chart({ stacked: true, threshold: 0.45 });

  expect(slots(container, "cap")).toHaveLength(2);
});

test("without a threshold there is no hairline, signal rect or cap", () => {
  const { container } = chart();

  expect(slots(container, "threshold")).toHaveLength(0);
  expect(slots(container, "bar-signal")).toHaveLength(0);
  expect(slots(container, "cap")).toHaveLength(0);
});

test("a threshold outside a fixed domain is left out", () => {
  const { container } = chart({ threshold: 1.5 });

  expect(slots(container, "threshold")).toHaveLength(0);
  expect(slots(container, "threshold-line")).toHaveLength(0);
});

test("end labels name each series when there are two or more", () => {
  const { container } = chart();

  expect(slots(container, "end-label").map((label) => label.textContent)).toStrictEqual(["Web", "API"]);
});

test("one series has no end labels", () => {
  const { container } = chart({ series: [api] });

  expect(slots(container, "end-labels")).toHaveLength(0);
});

test("with more than six categories every second label hides below the wide container size", () => {
  const seven = ["A", "B", "C", "D", "E", "F", "G"];
  const { container } = chart({ categories: seven, series: [{ name: "X", values: [1, 2, 3, 4, 5, 6, 7] }] });

  expect(hidden(container)).toStrictEqual([false, true, false, true, false, true, false]);
});

test("six categories or fewer all show", () => {
  const { container } = chart();

  expect(hidden(container)).toStrictEqual([false, false, false, false]);
});

test("a category label keeps its full text in title", () => {
  const { container } = chart({ categories: ["A very long category name", "B", "C", "D"] });

  expect(slots(container, "category")[0]?.getAttribute("title")).toBe("A very long category name");
});

test("the picture is one named image and the table sits outside it", () => {
  const { container } = chart();
  const picture = container.querySelector('[role="img"]');
  const table = container.querySelector('[data-slot="bar-chart-table"]');

  expect(picture?.getAttribute("aria-label")).toBe("Load by day");
  expect(table).not.toBeNull();
  expect(picture?.contains(table)).toBe(false);
  // A table ignores the 1px width of sr-only and widens the page, so a div hides it.
  expect(table?.parentElement?.tagName).toBe("DIV");
  expect(table?.parentElement?.className).toContain("sr-only");
  expect(table?.querySelector("caption")?.textContent).toBe("Load by day");
});

test("the table has every category and value", () => {
  const { container } = chart();
  const header = [...container.querySelectorAll("thead tr > *")].map((cell) => cell.textContent);
  const rows = [...container.querySelectorAll("tbody tr")].map((row) =>
    [...row.children].map((cell) => cell.textContent),
  );

  expect(header).toStrictEqual(["", "Web", "API"]);
  expect(rows).toStrictEqual([
    ["Mon", "20%", "10%"],
    ["Tue", "50%", "30%"],
    ["Wed", "no data", "40%"],
    ["Thu", "90%", "60%"],
  ]);
  expect(container.querySelector("tbody th")?.getAttribute("scope")).toBe("row");
});

test("the svg mirrors in right-to-left", () => {
  const { container } = chart();

  expect(container.querySelector("svg")?.getAttribute("class")).toContain("rtl:-scale-x-100");
});

test("renders on the server without hooks, the same for the same props", () => {
  const props = { label: "Load", categories, series: [web], locale: "en" };
  const first = renderToString(<BarChart {...props} />);

  expect(first).toContain("<rect");
  expect(renderToString(<BarChart {...props} />)).toBe(first);
});

test("no categories render the frame without bars", () => {
  const { container } = chart({ categories: [], series: [{ name: "X", values: [] }] });

  expect(container.querySelector("figure")).not.toBeNull();
  expect(slots(container, "bar")).toHaveLength(0);
});

test("a rect carries only SVG attributes", () => {
  const { container } = chart({ threshold: 0.45 });

  expect(container.querySelector("rect")?.hasAttribute("series")).toBe(false);
});

test("one series keeps the empty third grid cell, so the category row sits under the plot", () => {
  const { container } = chart({ series: [web] });
  const cells = [...container.querySelectorAll<HTMLElement>('[role="img"] > *')];

  expect(cells).toHaveLength(5);
  expect(cells[4]?.dataset["slot"]).toBe("bar-chart-x-axis");
});
