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
