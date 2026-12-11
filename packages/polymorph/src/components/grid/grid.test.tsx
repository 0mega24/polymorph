// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Grid } from "./grid.tsx";

afterEach(cleanup);

test("auto-fits columns no narrower than the minimum", () => {
  render(<Grid data-testid="grid" />);
  const el = screen.getByTestId("grid");

  expect(el.dataset["slot"]).toBe("grid");
  expect(el.className).toContain("grid-cols-[repeat(auto-fit,minmax(min(100%,var(--grid-min)),1fr))]");
  expect(el.className).toContain("[--grid-min:18rem]");
});

test("min and gap pick from their scales; a custom --grid-min overrides", () => {
  render(<Grid data-testid="grid" min="xs" gap="none" className="[--grid-min:30ch]" />);
  const el = screen.getByTestId("grid");

  expect(el.className).toContain("gap-0");
  expect(el.className).toContain("[--grid-min:30ch]");
  expect(el.className).not.toContain("[--grid-min:10rem]");
});

test("asChild styles the child list", () => {
  render(
    <Grid asChild>
      <ul aria-label="Cards" />
    </Grid>,
  );

  expect(screen.getByRole("list", { name: "Cards" }).dataset["slot"]).toBe("grid");
});
