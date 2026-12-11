// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Toggle } from "./toggle.tsx";

afterEach(cleanup);

test("toggles aria-pressed on click", () => {
  const onPressedChange = vi.fn<(pressed: boolean) => void>();
  render(
    <Toggle aria-label="Bold" onPressedChange={onPressedChange}>
      B
    </Toggle>,
  );
  const toggle = screen.getByRole("button", { name: "Bold" });

  expect(toggle.getAttribute("aria-pressed")).toBe("false");

  fireEvent.click(toggle);

  expect(toggle.getAttribute("aria-pressed")).toBe("true");
  expect(onPressedChange).toHaveBeenCalledWith(true);
  expect(toggle.dataset["slot"]).toBe("toggle");
});

test("applies variant and size classes", () => {
  render(
    <Toggle variant="outline" size="lg" aria-label="Italic">
      I
    </Toggle>,
  );
  const { className } = screen.getByRole("button");

  expect(className).toContain("border-input");
  expect(className).toContain("h-10");
  expect(className).toContain("pointer-coarse:min-h-11");
});
