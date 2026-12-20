// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Sparkline } from "./sparkline.tsx";

afterEach(cleanup);

test("draws one polyline point per value and marks the last", () => {
  render(<Sparkline points={[1, 3, 2, 5]} label="Rising" />);
  const svg = screen.getByRole("img", { name: "Rising" });

  expect(svg.dataset["slot"]).toBe("sparkline");
  expect(svg.querySelector("polyline")?.getAttribute("points")?.split(" ")).toHaveLength(4);

  const dot = svg.querySelector("circle");

  expect(dot?.getAttribute("cx")).toBe("117");
});

test("a flat series draws a centred line and is hidden without a label", () => {
  const { container } = render(<Sparkline points={[4, 4, 4]} />);
  const svg = container.querySelector("svg");

  expect(svg?.getAttribute("aria-hidden")).toBe("true");
  expect(svg?.querySelector("polyline")?.getAttribute("points")).toContain(",15");
});

test("a single point and no points both render", () => {
  const { container, rerender } = render(<Sparkline points={[7]} />);

  expect(container.querySelector("circle")).not.toBeNull();

  rerender(<Sparkline points={[]} />);

  expect(container.querySelector("circle")).toBeNull();
});

const must = <T,>(value: T | null | undefined): T => {
  if (value === null || value === undefined) {
    throw new Error("missing element");
  }
  return value;
};
const polylines = (svg: Element): readonly Element[] => [...svg.querySelectorAll("polyline")];
const ys = (line: Element): readonly string[] =>
  (line.getAttribute("points") ?? "").split(" ").map((pair) => pair.split(",")[1] ?? "");

const firstY = (points: readonly number[]): number => {
  const { container } = render(<Sparkline points={points} domain={[0, 100]} />);
  const line = must(container.querySelector("polyline"));
  return Number(ys(line)[0]);
};

const expectClose = (actual: readonly number[], expected: readonly number[]): void => {
  expect(actual).toHaveLength(expected.length);

  for (const [index, value] of expected.entries()) {
    expect(actual[index]).toBeCloseTo(value, 6);
  }
};

const numbers = (line: Element | undefined): number[] =>
  (line?.getAttribute("points") ?? "").split(/[ ,]/u).map(Number);

test("with no new props the markup is the same as before", () => {
  const { container } = render(<Sparkline points={[1, 3, 2, 5]} label="x" />);

  expect(container.innerHTML).toBe(
    '<svg data-slot="sparkline" viewBox="0 0 120 30" preserveAspectRatio="none" class="h-8 w-full max-w-60 text-foreground" role="img" aria-label="x"><polyline points="3,27 40,15 80,21 117,3" fill="none" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke"></polyline><circle cx="117" cy="3" r="2.5" fill="currentColor"></circle></svg>',
  );
});

test("a missed sample splits the line and a lone sample keeps a small dot", () => {
  const { container } = render(<Sparkline points={[1, 2, null, 4, null, 6, 7]} />);
  const svg = must(container.querySelector("svg"));

  expect(polylines(svg).map((line) => line.getAttribute("points")?.split(" ").length)).toStrictEqual([2, 2]);

  const dots = [...svg.querySelectorAll("circle")];

  expect(dots.map((dot) => dot.getAttribute("r"))).toStrictEqual(["1.3", "2.5"]);
  // The lone sample sits at index 3 of 7.
  expect(dots[0]?.getAttribute("cx")).toBe("60");
});

test("no end dot when the last sample is missed", () => {
  const { container } = render(<Sparkline points={[1, 2, 3, null]} />);

  expect(container.querySelector("circle")).toBeNull();
});

test("a fixed domain sets the scale and clamps", () => {
  expect(firstY([50, 50])).toBe(15);
  expect(firstY([23, 23])).toBeGreaterThan(firstY([95, 95]));
  expect(firstY([-20, -20])).toBe(27);
  expect(firstY([500, 500])).toBe(3);
});

// The auto scale is 0..10, so 5 is the middle.
test("a band is a polygon under the line and widens the auto scale", () => {
  const { container } = render(
    <Sparkline points={[5, 5, null, 5, 5]} band={[[0, 10], [0, 10], null, [0, 10], [0, 10]]} />,
  );
  const svg = must(container.querySelector("svg"));
  const polygons = [...svg.querySelectorAll("polygon")];
  const lines = polylines(svg);

  expect(polygons).toHaveLength(2);
  expect(polygons[0]?.getAttribute("fill")).toBe("currentColor");
  expect(svg.firstElementChild?.tagName).toBe("polygon");
  expect(ys(must(lines[0]))[0]).toBe("15");
});

// The crossing is halfway between the two samples, on the threshold.
test("a threshold draws a hairline and redraws the part above it in signal", () => {
  const { container } = render(<Sparkline points={[20, 80]} domain={[0, 100]} threshold={50} />);
  const svg = must(container.querySelector("svg"));
  const line = svg.querySelector("line");
  const [base, above] = polylines(svg);

  expect(line?.getAttribute("y1")).toBe("15");

  expectClose(numbers(base), [3, 22.2, 117, 7.8]);

  expect(above?.getAttribute("class")).toBe("text-signal");

  expectClose(numbers(above), [60, 15, 117, 7.8]);

  expect(svg.querySelector("circle")?.getAttribute("class")).toBe("text-signal");
});

test("no signal piece or signal dot when the line stays below the threshold", () => {
  const { container } = render(<Sparkline points={[20, 30]} domain={[0, 100]} threshold={50} />);

  const svg = must(container.querySelector("svg"));

  expect(polylines(svg)).toHaveLength(1);
  expect(container.querySelector("circle")?.getAttribute("class")).toBeNull();
});

test("tone sets the text colour and default keeps the old classes", () => {
  const { container } = render(
    <>
      <Sparkline points={[1, 2]} tone="default" />
      <Sparkline points={[1, 2]} tone="brand" />
      <Sparkline points={[1, 2]} tone="signal" />
      <Sparkline points={[1, 2]} tone="muted" />
    </>,
  );

  expect([...container.querySelectorAll("svg")].map((svg) => svg.getAttribute("class"))).toStrictEqual([
    "h-8 w-full max-w-60 text-foreground",
    "h-8 w-full max-w-60 text-brand",
    "h-8 w-full max-w-60 text-signal",
    "h-8 w-full max-w-60 text-muted-foreground",
  ]);
});

test("max-w-none removes the width cap", () => {
  const { container } = render(<Sparkline points={[1, 2]} className="max-w-none" />);

  expect(container.querySelector("svg")?.getAttribute("class")).toBe("h-8 w-full text-foreground max-w-none");
});

// The auto scale takes in the threshold, so the hairline sits at its true height and not on the highest point.
test("a threshold over the data stays above the line on the auto scale", () => {
  const { container } = render(<Sparkline points={[20, 40]} threshold={80} />);
  const lineY = Number(container.querySelector("line")?.getAttribute("y1"));

  expect(Number(container.querySelector("circle")?.getAttribute("cy"))).toBeGreaterThan(lineY);

  render(<Sparkline points={[null, null]} threshold={1} data-testid="empty" />);

  expect(screen.getByTestId("empty").querySelector("line")?.getAttribute("y1")).toBe("15");
});
