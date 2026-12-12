// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "./sheet-parts.tsx";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./sheet.tsx";

afterEach(cleanup);

test("opens from the trigger, closes with Escape, and defaults to the end side", () => {
  render(
    <Sheet>
      <SheetTrigger>Filters</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the results.</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose>Apply</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Filters" }));
  const sheet = screen.getByRole("dialog", { name: "Filters" });

  expect(sheet.dataset["side"]).toBe("end");
  expect(sheet.className).toContain("end-0");
  expect(sheet.className).toContain("rtl:pe-[max(1.5rem,env(safe-area-inset-left))]");

  fireEvent.keyDown(sheet, { key: "Escape" });

  expect(screen.queryByRole("dialog")).toBeNull();
});

test.each([
  ["top", "pt-safe-6"],
  ["bottom", "pb-safe-6"],
  ["start", "ps-[max(1.5rem,env(safe-area-inset-left))]"],
] as const)("side=%s pads the edge it touches with the safe area", (side, padding) => {
  render(
    <Sheet defaultOpen>
      <SheetContent side={side} aria-describedby={undefined}>
        <SheetTitle>Menu</SheetTitle>
      </SheetContent>
    </Sheet>,
  );
  const sheet = screen.getByRole("dialog");

  expect(sheet.dataset["side"]).toBe(side);
  expect(sheet.className).toContain(padding);
});

test("the close button uses the given label; showCloseButton={false} removes it", () => {
  const { rerender } = render(
    <Sheet defaultOpen>
      <SheetContent closeLabel="Hide" aria-describedby={undefined}>
        <SheetTitle>Menu</SheetTitle>
      </SheetContent>
    </Sheet>,
  );

  expect(screen.getByRole("button", { name: "Hide" }).dataset["slot"]).toBe("sheet-close");

  rerender(
    <Sheet defaultOpen>
      <SheetContent showCloseButton={false} aria-describedby={undefined}>
        <SheetTitle>Menu</SheetTitle>
      </SheetContent>
    </Sheet>,
  );

  expect(screen.queryByRole("button", { name: "Hide" })).toBeNull();

  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("portals into the given container", () => {
  const container = document.createElement("div");
  document.body.append(container);
  render(
    <Sheet defaultOpen>
      <SheetContent container={container} aria-describedby={undefined}>
        <SheetTitle>Scoped</SheetTitle>
      </SheetContent>
    </Sheet>,
  );

  expect(container.querySelector('[data-slot="sheet-content"]')).not.toBeNull();

  container.remove();
});

test.each([
  ["dim", "bg-background/80"],
  ["blur", "backdrop-blur-sm"],
  ["none", "bg-transparent"],
] as const)("backdrop=%s puts %s on the overlay", (backdrop, cls) => {
  render(
    <Sheet defaultOpen>
      <SheetContent backdrop={backdrop} aria-describedby={undefined}>
        <SheetTitle>Title</SheetTitle>
      </SheetContent>
    </Sheet>,
  );

  expect(document.querySelector('[data-slot$="-overlay"]')?.className).toContain(cls);
});

test("closeOnEscape=false keeps it open after Escape", () => {
  render(
    <Sheet defaultOpen>
      <SheetContent closeOnEscape={false} aria-describedby={undefined}>
        <SheetTitle>Title</SheetTitle>
      </SheetContent>
    </Sheet>,
  );
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

  expect(screen.queryByRole("dialog")).not.toBeNull();
});

test.each([
  ["sm", "start", "[--sheet-w:20rem]"],
  ["md", "start", "[--sheet-w:24rem]"],
  ["lg", "start", "[--sheet-w:40rem]"],
  ["sm", "bottom", "[--sheet-h:50dvh]"],
  ["md", "bottom", "[--sheet-h:90dvh]"],
  ["lg", "bottom", "[--sheet-h:100dvh]"],
] as const)("size=%s on side=%s sets %s", (size, side, cls) => {
  render(
    <Sheet defaultOpen>
      <SheetContent size={size} side={side} aria-describedby={undefined}>
        <SheetTitle>Title</SheetTitle>
      </SheetContent>
    </Sheet>,
  );
  const sheet = screen.getByRole("dialog");

  expect(sheet.className).toContain(cls);
});

test("fullScreen covers the viewport and drops the side size classes", () => {
  render(
    <Sheet defaultOpen>
      <SheetContent fullScreen aria-describedby={undefined}>
        <SheetTitle>Title</SheetTitle>
      </SheetContent>
    </Sheet>,
  );
  const cls = screen.getByRole("dialog").className;

  expect(cls).toContain("inset-0");
  expect(cls).toContain("max-w-none");
  expect(cls).not.toContain("max-w-(--sheet-w)");
  expect(cls).not.toContain("end-0");
  expect(cls).not.toContain("inset-y-0");
});

test.each([
  ["start", "max-w-(--sheet-w)"],
  ["end", "max-w-(--sheet-w)"],
  ["top", "max-h-(--sheet-h)"],
  ["bottom", "max-h-(--sheet-h)"],
] as const)("side=%s reads the size variable through %s", (side, cls) => {
  render(
    <Sheet defaultOpen>
      <SheetContent side={side} aria-describedby={undefined}>
        <SheetTitle>Title</SheetTitle>
      </SheetContent>
    </Sheet>,
  );

  expect(screen.getByRole("dialog").className).toContain(cls);
});

test("modal={false} has no overlay and leaves the page usable", () => {
  render(
    <>
      <button type="button">Page</button>
      <Sheet modal={false} defaultOpen>
        <SheetContent aria-describedby={undefined}>
          <SheetTitle>Inspector</SheetTitle>
        </SheetContent>
      </Sheet>
    </>,
  );
  const page = screen.getByRole("button", { name: "Page" });

  expect(document.querySelector('[data-slot="sheet-overlay"]')).toBeNull();
  expect(page.closest("[aria-hidden]")).toBeNull();
});
