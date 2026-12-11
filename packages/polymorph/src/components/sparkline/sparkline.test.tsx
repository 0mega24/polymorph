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
