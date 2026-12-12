// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { DialogTitle } from "../dialog/dialog-parts.tsx";
import { Dialog, DialogContent } from "../dialog/dialog.tsx";
import { SheetTitle } from "../sheet/sheet-parts.tsx";
import { Sheet, SheetContent } from "../sheet/sheet.tsx";
import { DragHandle } from "./drag-handle.tsx";

const HEIGHT = 400;

beforeEach(() => {
  vi.useFakeTimers();
  // React reads a timeStamp of 0 as missing and falls back to Date.now(), so never start at 0.
  vi.advanceTimersByTime(1000);
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(HEIGHT);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function renderHandle(snapPoints?: readonly number[]) {
  render(
    <Sheet defaultOpen>
      <SheetContent side="bottom" aria-describedby={undefined}>
        <SheetTitle>Menu</SheetTitle>
        <DragHandle label="Resize sheet" {...(snapPoints ? { snapPoints } : {})} />
      </SheetContent>
    </Sheet>,
  );
}

const sheetY = (): string => screen.getByRole("dialog").style.getPropertyValue("--pm-drag-y");

/** A slow drag (so it is not a flick) of `dy` pixels, released after the last move. */
function drag(dy: number): void {
  const handle = screen.getByRole("button", { name: "Resize sheet" });
  fireEvent.pointerDown(handle, { clientY: 100, pointerId: 1 });
  vi.advanceTimersByTime(500);
  fireEvent.pointerMove(handle, { clientY: 100 + dy, pointerId: 1 });
  fireEvent.pointerUp(handle, { clientY: 100 + dy, pointerId: 1 });
}

test("opens at the first snap point", () => {
  renderHandle([0.5, 1]);

  expect(sheetY()).toBe("50%");
});

test("a click cycles to the next point and the live text says so", () => {
  renderHandle([0.5, 1]);
  fireEvent.click(screen.getByRole("button", { name: "Resize sheet" }));

  expect(sheetY()).toBe("0%");
  expect(screen.getByRole("status").textContent).toBe("100%");
});

test("a click after the last point goes back to the first", () => {
  renderHandle([0.5, 1]);
  const handle = screen.getByRole("button", { name: "Resize sheet" });
  fireEvent.click(handle);
  fireEvent.click(handle);

  expect(sheetY()).toBe("50%");
});

test("a slow drag of 80% of the height closes the sheet", () => {
  renderHandle();
  drag(HEIGHT * 0.8);

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("a drag of 10% returns to the point", () => {
  renderHandle();
  drag(HEIGHT * 0.1);

  expect(sheetY()).toBe("0%");
  expect(screen.getByRole("dialog").dataset["dragging"]).toBeUndefined();
});

test("the pixel offset follows the pointer while dragging", () => {
  renderHandle();
  const handle = screen.getByRole("button", { name: "Resize sheet" });
  fireEvent.pointerDown(handle, { clientY: 100, pointerId: 1 });
  fireEvent.pointerMove(handle, { clientY: 160, pointerId: 1 });

  expect(sheetY()).toBe("60px");
  expect(screen.getByRole("dialog").dataset["dragging"]).toBe("");
});

test("a move under 4 px is a click, and the click after a real drag does not cycle", () => {
  renderHandle([0.5, 1]);
  const handle = screen.getByRole("button", { name: "Resize sheet" });
  fireEvent.pointerDown(handle, { clientY: 100, pointerId: 1 });
  fireEvent.pointerMove(handle, { clientY: 102, pointerId: 1 });
  fireEvent.pointerUp(handle, { clientY: 102, pointerId: 1 });

  expect(sheetY()).toBe("50%");

  drag(-120);
  fireEvent.click(handle);

  expect(sheetY()).toBe("0%");
});

test("a fast flick down from the lowest point closes the sheet", () => {
  renderHandle([0.5, 1]);
  const handle = screen.getByRole("button", { name: "Resize sheet" });
  fireEvent.pointerDown(handle, { clientY: 100, pointerId: 1 });
  vi.advanceTimersByTime(20);
  fireEvent.pointerMove(handle, { clientY: 130, pointerId: 1 });
  fireEvent.pointerUp(handle, { clientY: 130, pointerId: 1 });

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("the sheet content reads the offset variable", () => {
  render(
    <Sheet defaultOpen>
      <SheetContent side="bottom" aria-describedby={undefined}>
        <SheetTitle>Menu</SheetTitle>
      </SheetContent>
    </Sheet>,
  );

  expect(screen.getByRole("dialog").className).toContain("translate-y-[var(--pm-drag-y,0px)]");
});

test("the dialog sheet form reads the offset variable", () => {
  render(
    <Dialog defaultOpen>
      <DialogContent presentation="sheet" aria-describedby={undefined}>
        <DialogTitle>Menu</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  expect(screen.getByRole("dialog").className).toContain("translate-y-[var(--pm-drag-y,0px)]");
});

test("the handle in a dialog sheet moves the dialog and hides in the modal form", () => {
  render(
    <Dialog defaultOpen>
      <DialogContent presentation="sheet" aria-describedby={undefined}>
        <DialogTitle>Menu</DialogTitle>
        <DragHandle label="Resize sheet" snapPoints={[0.5, 1]} />
      </DialogContent>
    </Dialog>,
  );

  expect(sheetY()).toBe("50%");
  expect(screen.getByRole("dialog").className).toContain("group/dialog");
  expect(screen.getByRole("button", { name: "Resize sheet" }).parentElement?.className).toContain(
    "group-data-[presentation=modal]/dialog:hidden",
  );
});
