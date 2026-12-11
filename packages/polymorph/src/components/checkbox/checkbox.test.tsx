// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Checkbox } from "./checkbox.tsx";

afterEach(cleanup);

test("toggles on click and reports the new state", () => {
  const onCheckedChange = vi.fn<(checked: boolean | "indeterminate") => void>();
  render(<Checkbox aria-label="Accept" onCheckedChange={onCheckedChange} />);
  const box = screen.getByRole("checkbox", { name: "Accept" });

  expect(box.getAttribute("aria-checked")).toBe("false");

  fireEvent.click(box);

  expect(box.getAttribute("aria-checked")).toBe("true");
  expect(onCheckedChange).toHaveBeenCalledWith(true);
  expect(box.querySelector("[data-slot=checkbox-indicator]")).not.toBeNull();
});

test("indeterminate shows the mixed state", () => {
  render(<Checkbox aria-label="All" checked="indeterminate" />);
  const box = screen.getByRole("checkbox");

  expect(box.getAttribute("aria-checked")).toBe("mixed");
  expect(box.dataset["state"]).toBe("indeterminate");
  expect(box.querySelectorAll("svg")).toHaveLength(2);
});

test("has a tap area and does not toggle while disabled", () => {
  render(<Checkbox aria-label="Off" disabled />);
  const box = screen.getByRole("checkbox");
  fireEvent.click(box);

  expect(box.getAttribute("aria-checked")).toBe("false");
  expect(box.className).toContain("hit-area");
});
