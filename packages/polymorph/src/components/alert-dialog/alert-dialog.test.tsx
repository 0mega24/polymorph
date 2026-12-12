// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./alert-dialog-parts.tsx";
import { AlertDialog, AlertDialogContent, AlertDialogTrigger } from "./alert-dialog.tsx";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function stubViewport(wide: boolean) {
  vi.stubGlobal("matchMedia", (media: string) => ({
    media,
    matches: wide,
    addEventListener: vi.fn<() => void>(),
    removeEventListener: vi.fn<() => void>(),
  }));
}

function Example({ onAction }: { onAction?: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger>Delete</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete the file?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep</AlertDialogCancel>
          <AlertDialogAction {...(onAction ? { onClick: onAction } : {})}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

test("opens as an alertdialog, focuses Cancel, and closes with Escape", () => {
  stubViewport(true);
  render(<Example />);
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));
  const dialog = screen.getByRole("alertdialog", { name: "Delete the file?" });

  expect(dialog.dataset["presentation"]).toBe("modal");
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Keep" }));

  fireEvent.keyDown(dialog, { key: "Escape" });

  expect(screen.queryByRole("alertdialog")).toBeNull();
});

test("action and cancel are styled as buttons and close the dialog", () => {
  stubViewport(false);
  const onAction = vi.fn<() => void>();
  render(<Example onAction={onAction} />);
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));

  expect(screen.getByRole("alertdialog").dataset["presentation"]).toBe("sheet");

  const cancel = screen.getByRole("button", { name: "Keep" });

  expect(cancel.className).toContain("border-(color:--pm-outline-border");
  expect(cancel.parentElement?.dataset["slot"]).toBe("alert-dialog-footer");

  const action = screen.getByText("Delete", { selector: '[data-slot="alert-dialog-action"]' });

  expect(action.className).toContain("bg-button");

  fireEvent.click(action);

  expect(onAction).toHaveBeenCalledWith(expect.objectContaining({ type: "click" }));
  expect(screen.queryByRole("alertdialog")).toBeNull();
});

test("an explicit presentation and container are honoured", () => {
  stubViewport(false);
  const container = document.createElement("div");
  document.body.append(container);
  render(
    <AlertDialog defaultOpen>
      <AlertDialogContent presentation="modal" container={container} aria-describedby={undefined}>
        <AlertDialogTitle>Sure?</AlertDialogTitle>
        <AlertDialogCancel>No</AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>,
  );
  const dialog = container.querySelector<HTMLElement>('[data-slot="alert-dialog-content"]');

  expect(dialog?.dataset["presentation"]).toBe("modal");

  container.remove();
});

test.each([
  ["dim", "bg-background/80"],
  ["blur", "backdrop-blur-sm"],
  ["none", "bg-transparent"],
] as const)("backdrop=%s puts %s on the overlay", (backdrop, cls) => {
  stubViewport(true);
  render(
    <AlertDialog defaultOpen>
      <AlertDialogContent backdrop={backdrop} aria-describedby={undefined}>
        <AlertDialogTitle>Title</AlertDialogTitle>
      </AlertDialogContent>
    </AlertDialog>,
  );

  expect(document.querySelector('[data-slot$="-overlay"]')?.className).toContain(cls);
});
