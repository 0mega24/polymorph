// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { PasswordStrength } from "./password-strength.tsx";

afterEach(cleanup);

const labels = ["Too weak", "Weak", "Fair", "Good", "Strong"] as const;
const segments = (root: HTMLElement) => [
  ...root.querySelectorAll<HTMLElement>('[data-slot="password-strength-segment"]'),
];
const filled = (root: HTMLElement) => segments(root).filter((segment) => segment.dataset["filled"] !== undefined);

test("sets the slot and score, and the label is a status", () => {
  render(<PasswordStrength score={3} labels={labels} />);
  const status = screen.getByRole("status");

  expect(status.textContent).toBe("Good");
  expect(status.dataset["slot"]).toBe("password-strength-label");
  expect(status.parentElement?.dataset["slot"]).toBe("password-strength");
  expect(status.parentElement?.dataset["score"]).toBe("3");
});

test.each([
  [0, "bg-destructive"],
  [1, "bg-destructive"],
  [2, "bg-primary"],
  [3, "bg-primary"],
  [4, "bg-primary"],
] as const)("score %i fills that many segments in %s", (score, colour) => {
  const { container } = render(<PasswordStrength score={score} labels={labels} />);

  expect(segments(container)).toHaveLength(4);
  expect(filled(container)).toHaveLength(score);
  expect(filled(container).every((segment) => segment.className.includes(colour))).toBe(true);
  expect(screen.getByRole("status").textContent).toBe(labels[score]);
});

test("the bar row is hidden from assistive tech", () => {
  const { container } = render(<PasswordStrength score={2} labels={labels} />);

  expect(segments(container)[0]?.parentElement?.getAttribute("aria-hidden")).toBe("true");
});

test("id and className land on the root", () => {
  const { container } = render(<PasswordStrength score={1} labels={labels} id="pw-strength" className="mt-2" />);
  const root = container.firstElementChild;

  expect(root?.id).toBe("pw-strength");
  expect(root?.className).toContain("mt-2");
});
