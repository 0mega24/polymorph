// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import type { Presentation } from "../../hooks/use-presentation.ts";
import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./dialog-parts.tsx";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "./dialog.tsx";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

/** `wide` stands for an expanded viewport with a fine pointer. */
function stubViewport(wide: boolean) {
  vi.stubGlobal("matchMedia", (media: string) => ({
    media,
    matches: wide,
    addEventListener: vi.fn<() => void>(),
    removeEventListener: vi.fn<() => void>(),
  }));
}

function Example({ presentation = "auto", open }: { presentation?: Presentation; open?: boolean }) {
  return (
    <Dialog {...(open === undefined ? {} : { defaultOpen: open })}>
      <DialogTrigger>Edit profile</DialogTrigger>
      <DialogContent presentation={presentation} closeLabel="Dismiss">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change your name.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

test("opens from the trigger and closes with Escape", () => {
  stubViewport(true);
  render(<Example />);

  expect(screen.queryByRole("dialog")).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Edit profile" }));
  const dialog = screen.getByRole("dialog", { name: "Edit profile" });

  expect(dialog.dataset["slot"]).toBe("dialog-content");
  expect(screen.getByText("Change your name.").dataset["slot"]).toBe("dialog-description");

  fireEvent.keyDown(dialog, { key: "Escape" });

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("the close button uses the given label and closes the dialog", () => {
  stubViewport(true);
  render(<Example open />);
  fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));

  expect(screen.queryByRole("dialog")).toBeNull();
});

test("auto is a centred modal on an expanded viewport with a mouse", () => {
  stubViewport(true);
  render(<Example open />);
  const dialog = screen.getByRole("dialog");

  expect(dialog.dataset["presentation"]).toBe("modal");
  expect(dialog.className).toContain("m-auto");
  expect(dialog.className).not.toContain("rounded-t-xl");
});

test("auto is a bottom sheet with safe-area padding on compact or touch screens", () => {
  stubViewport(false);
  render(<Example open />);
  const dialog = screen.getByRole("dialog");

  expect(dialog.dataset["presentation"]).toBe("sheet");
  expect(dialog.className).toContain("bottom-0");
  expect(dialog.className).toContain("pb-safe-6");
  expect(dialog.className).toContain("short:top-0");
});

test("an explicit presentation overrides auto, and the footer follows it", () => {
  stubViewport(true);
  render(<Example presentation="sheet" open />);

  expect(screen.getByRole("dialog").dataset["presentation"]).toBe("sheet");

  const footer = screen.getByRole("button", { name: "Cancel" }).parentElement;

  expect(footer?.dataset["slot"]).toBe("dialog-footer");
  expect(footer?.className).toContain("flex-col-reverse");
});

test("showCloseButton={false} removes the close button", () => {
  stubViewport(false);
  render(
    <Dialog defaultOpen>
      <DialogContent showCloseButton={false} aria-describedby={undefined}>
        <DialogTitle>Plain</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
});

test("portals into the given container", () => {
  stubViewport(false);
  const container = document.createElement("div");
  document.body.append(container);
  render(
    <Dialog defaultOpen>
      <DialogContent container={container} aria-describedby={undefined}>
        <DialogTitle>Scoped</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  expect(container.querySelector('[data-slot="dialog-content"]')).not.toBeNull();

  container.remove();
});

test.each([
  ["dim", "bg-background/80"],
  ["blur", "backdrop-blur-sm"],
  ["none", "bg-transparent"],
] as const)("backdrop=%s puts %s on the overlay", (backdrop, cls) => {
  stubViewport(true);
  render(
    <Dialog defaultOpen>
      <DialogContent backdrop={backdrop} aria-describedby={undefined}>
        <DialogTitle>Title</DialogTitle>
      </DialogContent>
    </Dialog>,
  );

  expect(document.querySelector('[data-slot$="-overlay"]')?.className).toContain(cls);
});

test("closeOnEscape=false keeps it open after Escape", () => {
  stubViewport(true);
  render(
    <Dialog defaultOpen>
      <DialogContent closeOnEscape={false} aria-describedby={undefined}>
        <DialogTitle>Title</DialogTitle>
      </DialogContent>
    </Dialog>,
  );
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

  expect(screen.queryByRole("dialog")).not.toBeNull();
});
