// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Center } from "./center.tsx";

afterEach(cleanup);

test("caps prose at a readable measure with gutters by default", () => {
  render(<Center data-testid="center" />);
  const el = screen.getByTestId("center");

  expect(el.dataset["slot"]).toBe("center");
  expect(el.className).toContain("mx-auto");
  expect(el.className).toContain("max-w-[70ch]");
  expect(el.className).toContain("px-[clamp(1rem,4vw,2rem)]");
});

test("the content measure fills app canvases, and gutters can be turned off", () => {
  render(<Center data-testid="center" measure="content" gutters={false} />);
  const el = screen.getByTestId("center");

  expect(el.className).toContain("max-w-wide");
  expect(el.className).not.toContain("max-w-[70ch]");
  expect(el.className).not.toContain("px-");
});

test("asChild renders the child element, e.g. main", () => {
  render(
    <Center asChild>
      <main>Body</main>
    </Center>,
  );

  expect(screen.getByRole("main").dataset["slot"]).toBe("center");
});
