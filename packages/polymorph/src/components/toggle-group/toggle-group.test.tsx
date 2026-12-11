// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { ToggleGroup, ToggleGroupItem } from "./toggle-group.tsx";

afterEach(cleanup);

test("single mode selects one item at a time", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(
    <ToggleGroup type="single" aria-label="Align" onValueChange={onValueChange}>
      <ToggleGroupItem value="start">Start</ToggleGroupItem>
      <ToggleGroupItem value="end">End</ToggleGroupItem>
    </ToggleGroup>,
  );
  fireEvent.click(screen.getByRole("radio", { name: "Start" }));
  fireEvent.click(screen.getByRole("radio", { name: "End" }));

  expect(onValueChange).toHaveBeenLastCalledWith("end");
  expect(screen.getByRole("radio", { name: "Start" }).getAttribute("aria-checked")).toBe("false");
  expect(screen.getByRole("radio", { name: "End" }).getAttribute("aria-checked")).toBe("true");
});

test("arrow keys move focus between items", async () => {
  render(
    <ToggleGroup type="multiple" aria-label="Format">
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
    </ToggleGroup>,
  );
  const bold = screen.getByRole("button", { name: "Bold" });
  bold.focus();
  fireEvent.keyDown(bold, { key: "ArrowRight" });
  // Radix moves roving focus in a timeout.
  await waitFor(() => {
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Italic" }));
  });
});

test("the group's variant and size win over the item's own", () => {
  render(
    <ToggleGroup type="multiple" variant="outline" size="sm" aria-label="Style">
      <ToggleGroupItem value="a" size="lg">
        A
      </ToggleGroupItem>
    </ToggleGroup>,
  );
  const item = screen.getByRole("button", { name: "A" });

  expect(item.dataset["variant"]).toBe("outline");
  expect(item.dataset["size"]).toBe("sm");
  expect(item.className).toContain("border-input");
  expect(item.className).toContain("h-8");
});

test("items keep their own style without a group style", () => {
  render(
    <ToggleGroup type="single" aria-label="Size">
      <ToggleGroupItem value="a" variant="outline">
        A
      </ToggleGroupItem>
    </ToggleGroup>,
  );

  expect(screen.getByRole("radio").dataset["variant"]).toBe("outline");
  expect(screen.getByRole("radiogroup", { name: "Size" }).dataset["slot"]).toBe("toggle-group");
});

test("chip and swatch groups keep their items apart", () => {
  render(
    <ToggleGroup type="single" variant="swatch" aria-label="Colour">
      <ToggleGroupItem value="red" color="#f00" aria-label="Red" />
      <ToggleGroupItem value="plain" aria-label="Plain" />
    </ToggleGroup>,
  );
  const red = screen.getByRole("radio", { name: "Red" });

  expect(red.style.backgroundColor).toBe("#f00");
  expect(red.className).toContain("rounded-marker");
  expect(red.className).not.toContain("-ms-px");
  expect(screen.getByRole("radiogroup").className).toContain("gap-2");
  expect(screen.getByRole("radio", { name: "Plain" }).style.backgroundColor).toBe("");
});

test("segmented items join and chips are pills", () => {
  render(
    <>
      <ToggleGroup type="single" variant="segmented" aria-label="View">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" variant="chip" aria-label="Tags">
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>
    </>,
  );

  expect(screen.getByRole("radio", { name: "A" }).className).toContain("-ms-px");
  expect(screen.getByRole("radio", { name: "B" }).className).not.toContain("-ms-px");
  expect(screen.getByRole("radio", { name: "B" }).className).toContain("rounded-chip");
});
