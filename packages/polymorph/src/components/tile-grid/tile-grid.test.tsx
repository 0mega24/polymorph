// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { TileGrid } from "./tile-grid.tsx";

afterEach(cleanup);

test("uses the gutter gap and a minimum tile width", () => {
  render(<TileGrid data-testid="tiles" />);
  const el = screen.getByTestId("tiles");

  expect(el.dataset["slot"]).toBe("tile-grid");
  expect(el.className).toContain("gap-[var(--pm-gutter,1rem)]");
  expect(el.className).toContain("[--grid-min:14rem]");
});

test("min changes the tile width", () => {
  render(<TileGrid data-testid="tiles" min="lg" />);

  expect(screen.getByTestId("tiles").className).toContain("[--grid-min:24rem]");
});

const cls = (): string => screen.getByTestId("tiles").className;

test("columns gives one column, two from medium and the count from expanded; without it the grid auto-fits", () => {
  const { rerender } = render(<TileGrid data-testid="tiles" columns={3} />);

  expect(cls()).toContain("grid-cols-1");
  expect(cls()).toContain("@medium:grid-cols-2");
  expect(cls()).toContain("@expanded:grid-cols-3");
  expect(cls()).not.toContain("repeat(auto-fit");

  rerender(<TileGrid data-testid="tiles" columns={4} />);

  expect(cls()).toContain("@expanded:grid-cols-4");

  rerender(<TileGrid data-testid="tiles" />);

  expect(cls()).toContain("repeat(auto-fit");
});
