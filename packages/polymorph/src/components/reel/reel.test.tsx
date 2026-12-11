// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Reel } from "./reel.tsx";

afterEach(cleanup);

test("scrolls and snaps inside itself and is keyboard-focusable", () => {
  render(
    <Reel asChild aria-label="Albums">
      <section />
    </Reel>,
  );
  const el = screen.getByRole("region", { name: "Albums" });

  expect(el.dataset["slot"]).toBe("reel");
  expect(el.tabIndex).toBe(0);
  expect(el.className).toContain("overflow-x-auto");
  expect(el.className).toContain("snap-x");
  expect(el.className).toContain("scrollbar-thin");
  expect(el.className).toContain("max-w-full");
});

test("itemWidth sizes the children; tabIndex can be overridden", () => {
  render(<Reel data-testid="reel" itemWidth="md" tabIndex={-1} />);
  const el = screen.getByTestId("reel");

  expect(el.className).toContain("*:w-64");
  expect(el.tabIndex).toBe(-1);
});

test("asChild styles the child list", () => {
  render(
    <Reel asChild>
      <ul aria-label="Photos" />
    </Reel>,
  );

  expect(screen.getByRole("list", { name: "Photos" }).dataset["slot"]).toBe("reel");
});
