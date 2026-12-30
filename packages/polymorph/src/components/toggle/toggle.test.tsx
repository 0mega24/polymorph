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
