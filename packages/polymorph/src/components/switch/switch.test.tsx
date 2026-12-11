// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Switch } from "./switch.tsx";

afterEach(cleanup);

test("switches on click and reports the new state", () => {
  const onCheckedChange = vi.fn<(checked: boolean) => void>();
  render(<Switch aria-label="Wi-Fi" onCheckedChange={onCheckedChange} />);
  const toggle = screen.getByRole("switch", { name: "Wi-Fi" });
  fireEvent.click(toggle);

  expect(toggle.getAttribute("aria-checked")).toBe("true");
  expect(onCheckedChange).toHaveBeenCalledWith(true);
  expect(toggle.querySelector<HTMLElement>("[data-slot=switch-thumb]")?.dataset["state"]).toBe("checked");
});

test("has a tap area and ignores clicks while disabled", () => {
  render(<Switch aria-label="Bluetooth" defaultChecked disabled />);
  const toggle = screen.getByRole("switch");
  fireEvent.click(toggle);

  expect(toggle.getAttribute("aria-checked")).toBe("true");
  expect(toggle.className).toContain("hit-area");
});
