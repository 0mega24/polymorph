// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { NO_DEFAULTS, setComponentDefaults } from "../../provider/component-defaults.ts";
import { Status } from "./status.tsx";

afterEach(() => {
  cleanup();
  setComponentDefaults(NO_DEFAULTS);
});

// Each state has its own shape, not only its own colour: a shape class and one more mark per state.
test.each([
  ["ok", "border-[0.125em]", "border-muted-foreground"],
  ["warn", "bg-linear-to-t", "border-signal"],
  ["down", "rounded-full", "bg-signal"],
  ["unknown", "border-dashed", "border-muted-foreground"],
  ["off", "h-[0.125em]", "rounded-none"],
  ["pending", "bg-[radial-gradient(circle,var(--color-muted-foreground)_25%,transparent_30%)]", "animate-pm-pulse"],
] as const)("%s sets data-state and draws its shape (%s)", (state, shape, mark) => {
  render(<Status state={state}>word</Status>);
  const root = screen.getByText("word").parentElement;
  const dot = root?.querySelector("[data-slot=status-dot]");

  expect(root?.dataset["state"]).toBe(state);
  expect(dot?.getAttribute("aria-hidden")).toBe("true");
  expect(dot?.className.split(" ")).toStrictEqual(expect.arrayContaining([shape, mark]));
  expect(dot?.className.includes("border-dashed")).toBe(state === "unknown");
});

test("the word is the accessible text, and iconOnly hides it visually only", () => {
  const { rerender } = render(<Status state="down">down 12m</Status>);

  // The word, not the empty dot, sets the baseline (a thin `off` bar would shift the line otherwise).
  expect(screen.getByText("down 12m").className).toBe("self-baseline");

  rerender(
    <Status state="down" iconOnly>
      down 12m
    </Status>,
  );

  expect(screen.getByText("down 12m").className).toContain("sr-only");
});

test("className merges and component defaults reach it", () => {
  setComponentDefaults({ Status: { className: "text-lg" } });
  render(
    <Status state="ok" className="mx-2" data-testid="s">
      up
    </Status>,
  );
  const root = screen.getByTestId("s");

  expect(root.className).toContain("mx-2");
  expect(root.className).toContain("text-lg");
});

test("children are required", () => {
  // @ts-expect-error a status without a word must not compile
  expect(() => render(<Status state="ok" />)).not.toThrow();
});
