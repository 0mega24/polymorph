// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { Meter } from "./meter.tsx";

afterEach(cleanup);

test("is a native meter with a slot and the native attributes", () => {
  render(<Meter aria-label="Storage" value={72} max={100} low={30} high={80} optimum={0} />);
  const meter = screen.getByLabelText("Storage");

  expect(meter.tagName).toBe("METER");
  expect(meter.dataset["slot"]).toBe("meter");
  expect(meter.getAttribute("value")).toBe("72");
  expect(meter.getAttribute("max")).toBe("100");
  expect(meter.getAttribute("low")).toBe("30");
  expect(meter.getAttribute("high")).toBe("80");
  expect(meter.getAttribute("optimum")).toBe("0");
});

test("className merges and wins conflicts", () => {
  render(<Meter aria-label="Storage" value={1} className="w-1/2" />);
  const meter = screen.getByLabelText("Storage");

  expect(meter.className).toContain("w-1/2");
  expect(meter.className).not.toContain("w-full");
});

test("renders on the server", () => {
  expect(renderToString(<Meter aria-label="Storage" value={1} />)).toContain('data-slot="meter"');
});
