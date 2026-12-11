// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Frame } from "./frame.tsx";

afterEach(cleanup);

test("crops media to a 16:9 box by default", () => {
  render(
    <Frame data-testid="frame">
      <img src="data:," alt="Cover" />
    </Frame>,
  );
  const el = screen.getByTestId("frame");

  expect(el.dataset["slot"]).toBe("frame");
  expect(el.className).toContain("aspect-video");
  expect(el.className).toContain("*:object-cover");
  expect(el.className).toContain("overflow-hidden");
});

test("ratio maps to an aspect class", () => {
  render(<Frame data-testid="frame" ratio="3/4" />);
  const el = screen.getByTestId("frame");

  expect(el.className).toContain("aspect-3/4");
  expect(el.className).not.toContain("aspect-video");
});

test("asChild renders the child element, e.g. figure", () => {
  render(
    <Frame asChild ratio="1/1">
      <figure aria-label="Photo" />
    </Frame>,
  );
  const figure = screen.getByRole("figure", { name: "Photo" });

  expect(figure.className).toContain("aspect-square");
});
