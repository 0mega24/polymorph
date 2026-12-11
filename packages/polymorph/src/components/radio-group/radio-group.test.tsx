// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { RadioGroup, RadioGroupItem } from "./radio-group.tsx";

afterEach(cleanup);

function Plans({ onValueChange }: { onValueChange?: (value: string) => void }) {
  return (
    <RadioGroup aria-label="Plan" defaultValue="free" onValueChange={onValueChange}>
      <RadioGroupItem value="free" aria-label="Free" />
      <RadioGroupItem value="pro" aria-label="Pro" />
      <RadioGroupItem value="team" aria-label="Team" disabled />
    </RadioGroup>
  );
}

test("selects an item on click", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(<Plans onValueChange={onValueChange} />);
  fireEvent.click(screen.getByRole("radio", { name: "Pro" }));

  expect(onValueChange).toHaveBeenCalledWith("pro");
  expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true");
  expect(screen.getByRole("radio", { name: "Free" }).getAttribute("aria-checked")).toBe("false");
  expect(screen.getByRole("radiogroup").dataset["slot"]).toBe("radio-group");
});

test("arrow keys move focus to the next enabled item", async () => {
  render(<Plans />);
  const free = screen.getByRole("radio", { name: "Free" });
  free.focus();
  const pro = screen.getByRole("radio", { name: "Pro" });
  fireEvent.keyDown(free, { key: "ArrowDown" });
  // Radix moves roving focus in a timeout.
  await waitFor(() => {
    expect(document.activeElement).toBe(pro);
  });
  fireEvent.keyDown(pro, { key: "ArrowDown" });
  await waitFor(() => {
    expect(document.activeElement).toBe(free);
  });
});

test("the checked item shows a dot indicator and has a tap area", () => {
  render(<Plans />);
  const free = screen.getByRole("radio", { name: "Free" });

  expect(free.querySelector("[data-slot=radio-group-indicator] span")).not.toBeNull();
  expect(screen.getByRole("radio", { name: "Pro" }).querySelector("[data-slot=radio-group-indicator]")).toBeNull();
  expect(free.className).toContain("hit-area");
});
