// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { Pane } from "./pane.tsx";

afterEach(cleanup);

test("a titled pane is named by its title", () => {
  render(<Pane title="main">body</Pane>);

  expect(screen.getByRole("region", { name: "main" }).dataset["slot"]).toBe("pane");
  expect(screen.getByText("main").dataset["slot"]).toBe("pane-title");
});

test("data-active is set only when active", () => {
  const { rerender } = render(<Pane data-testid="p" />);

  expect(screen.getByTestId("p").dataset["active"]).toBeUndefined();

  rerender(<Pane data-testid="p" active />);

  expect(screen.getByTestId("p").dataset["active"]).toBe("true");
});

test("a focusable pane takes focus and shows a focus ring", () => {
  render(<Pane data-testid="p" tabIndex={-1} />);
  const pane = screen.getByTestId("p");
  pane.focus();

  expect(document.activeElement).toBe(pane);
  expect(pane.className).toContain("focus-visible:ring-[3px]");
  expect(pane.className).toContain("outline-none");
});

test("a pane may shrink in a grid", () => {
  render(<Pane data-testid="p" />);

  expect(screen.getByTestId("p").className).toContain("min-w-0");
});

test("renders on the server", () => {
  expect(renderToString(<Pane title="t" />)).toContain('data-slot="pane-title"');
});

test("padding follows the preset density", () => {
  render(<Pane data-testid="p" />);

  expect(screen.getByTestId("p").className).toContain("p-pane");
});
