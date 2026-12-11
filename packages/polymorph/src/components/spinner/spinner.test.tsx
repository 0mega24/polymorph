// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Spinner } from "./spinner.tsx";

afterEach(cleanup);

test('is a status named "Loading" by default with a spinning, decorative icon', () => {
  render(<Spinner />);
  const status = screen.getByRole("status", { name: "Loading" });

  expect(status.dataset["slot"]).toBe("spinner");

  const icon = status.querySelector("svg");

  expect(icon?.getAttribute("aria-hidden")).toBe("true");
  expect(icon?.getAttribute("class")).toContain("animate-spin");
  expect(icon?.getAttribute("class")).toContain("motion-reduce:animate-none");
});

test("label names the status and className sizes it", () => {
  render(<Spinner label="Saving" className="size-8" />);
  const status = screen.getByRole("status", { name: "Saving" });

  expect(status.className).toContain("size-8");
  expect(status.className).not.toContain("size-4");
});
