// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Rating } from "./rating.tsx";

afterEach(cleanup);

test("has an accessible label and fills by fraction", () => {
  render(<Rating value={4} label="4 out of 5 stars" />);
  const el = screen.getByRole("img", { name: "4 out of 5 stars" });

  expect(el.dataset["slot"]).toBe("rating");
  expect(el.querySelectorAll("svg")).toHaveLength(10);
  expect(el.querySelector<HTMLElement>("[data-slot=rating-filled]")?.style.width).toBe("80%");
});

test("clamps out-of-range values and handles a zero max", () => {
  const { rerender } = render(<Rating value={9} max={5} label="x" />);

  expect(screen.getByRole("img").querySelector<HTMLElement>("[data-slot=rating-filled]")?.style.width).toBe("100%");

  rerender(<Rating value={-1} max={3} label="x" />);

  expect(screen.getByRole("img").querySelector<HTMLElement>("[data-slot=rating-filled]")?.style.width).toBe("0%");

  rerender(<Rating value={1} max={0} label="x" />);

  expect(screen.getByRole("img").querySelector<HTMLElement>("[data-slot=rating-filled]")?.style.width).toBe("0%");
});

test("the filled colour is the surrounding text colour unless a tone is set", () => {
  const { rerender } = render(<Rating value={3} label="3 stars" />);

  expect(screen.getByRole("img").className).not.toMatch(/text-(?:primary|brand|signal)/u);
  expect(screen.getByRole("img").querySelector("[data-slot=rating-filled]")?.className).not.toContain("text-");

  rerender(<Rating value={3} label="3 stars" tone="brand" />);

  expect(screen.getByRole("img").className).toContain("text-brand");
});
