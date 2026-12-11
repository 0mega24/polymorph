// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Progress } from "./progress.tsx";

afterEach(cleanup);

const indicator = (bar: HTMLElement) => bar.querySelector<HTMLElement>('[data-slot="progress-indicator"]');

test("exposes the value and fills to its percentage of max", () => {
  render(<Progress aria-label="Upload" value={30} max={60} />);
  const bar = screen.getByRole("progressbar", { name: "Upload" });

  expect(bar.getAttribute("aria-valuenow")).toBe("30");
  expect(bar.getAttribute("aria-valuemax")).toBe("60");
  expect(indicator(bar)?.style.width).toBe("50%");
});

test("clamps to the track", () => {
  render(<Progress aria-label="Over" value={150} />);

  expect(indicator(screen.getByRole("progressbar"))?.style.width).toBe("100%");
});

test("without a value it is indeterminate and has no fixed width", () => {
  render(<Progress aria-label="Loading" />);
  const bar = screen.getByRole("progressbar");

  expect(bar.dataset["state"]).toBe("indeterminate");
  expect(bar.hasAttribute("aria-valuenow")).toBe(false);
  expect(indicator(bar)?.style.width).toBe("");
});
