// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { NO_DEFAULTS, setComponentDefaults } from "../../provider/component-defaults.ts";
import { RadialMeter } from "./radial-meter.tsx";

afterEach(() => {
  cleanup();
  setComponentDefaults(NO_DEFAULTS);
});

function valueDash(container: HTMLElement): string {
  const arc = container.querySelector<SVGCircleElement>("[data-slot=radial-meter-value]");

  return arc?.style.strokeDasharray ?? "";
}

test("is a named meter with clamped aria values and the label as valuetext", () => {
  render(
    <RadialMeter aria-label="CPU" value={150} min={0} max={100}>
      72%
    </RadialMeter>,
  );
  const meter = screen.getByRole("meter", { name: "CPU" });

  expect(meter.getAttribute("aria-valuenow")).toBe("100");
  expect(meter.getAttribute("aria-valuemin")).toBe("0");
  expect(meter.getAttribute("aria-valuemax")).toBe("100");
  expect(meter.getAttribute("aria-valuetext")).toBe("72%");
  expect(meter.querySelector("[data-slot=radial-meter-label]")?.textContent).toBe("72%");
  expect(meter.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

test.each([
  [{ value: 50, max: 100 }, "optimum", "stroke-primary"],
  [{ value: 10, max: 100, low: 20, high: 80, optimum: 50 }, "suboptimum", "stroke-signal"],
  [{ value: 90, max: 100, low: 20, high: 80, optimum: 5 }, "even-less-good", "stroke-signal"],
] as const)("%o sets data-state %s and the stroke %s", (props, state, stroke) => {
  const { container } = render(<RadialMeter {...props}>x</RadialMeter>);
  const arc = container.querySelector("[data-slot=radial-meter-value]");

  expect(screen.getByRole("meter").dataset["state"]).toBe(state);
  expect(arc?.getAttribute("class")).toContain(stroke);
});

test.each([
  ["ring", 0, "0 100"],
  ["ring", 50, "50 100"],
  ["ring", 100, "100 100"],
  ["gauge", 0, "0 100"],
  ["gauge", 40, "30 100"],
  ["gauge", 100, "75 100"],
] as const)("%s at %s draws the arc as %s", (variant, value, dash) => {
  const { container } = render(
    <RadialMeter variant={variant} value={value} max={100}>
      x
    </RadialMeter>,
  );

  expect(valueDash(container)).toBe(dash);
  expect(screen.getByRole("meter").dataset["variant"]).toBe(variant);
});

test("the track has the full sweep; max equal to min draws an empty arc", () => {
  const { container } = render(
    <RadialMeter variant="gauge" value={5} min={5} max={5}>
      x
    </RadialMeter>,
  );

  expect(container.querySelector<SVGCircleElement>("[data-slot=radial-meter-track]")?.style.strokeDasharray).toBe(
    "75 100",
  );
  expect(valueDash(container)).toBe("0 100");
});

test("renders on the server", () => {
  expect(renderToString(<RadialMeter value={1}>1%</RadialMeter>)).toContain('data-slot="radial-meter"');
});

test("applies the component defaults", () => {
  setComponentDefaults({ RadialMeter: { className: "text-lg" } });
  render(<RadialMeter value={1}>x</RadialMeter>);

  expect(screen.getByRole("meter").className).toContain("text-lg");
});

test("a missing reading (NaN) draws an empty arc, not a full ring", () => {
  const { container } = render(<RadialMeter value={Number.NaN}>no data</RadialMeter>);

  expect(valueDash(container)).toBe("0 100");
  expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("0");
});
