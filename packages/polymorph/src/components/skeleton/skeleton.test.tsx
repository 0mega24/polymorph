// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Skeleton } from "./skeleton.tsx";

afterEach(cleanup);

test("pulses (theme.css stops it for reduced motion) and merges className", () => {
  render(<Skeleton data-testid="skeleton" className="h-4 w-48 rounded-full" />);
  const el = screen.getByTestId("skeleton");

  expect(el.dataset["slot"]).toBe("skeleton");
  expect(el.className).toContain("animate-pulse");
  expect(el.className).toContain("rounded-full");
  expect(el.className).not.toContain("rounded-md");
});
