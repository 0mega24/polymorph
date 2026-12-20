// @vitest-environment happy-dom
// Commits per user action for the interactive parts, pinned. A higher count is a regression to look at (an
// unstable context value, state set twice); a lower one is a win: update the pin. A part id is missing from
// the counts when nothing inside it rendered.
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, expect, test } from "vitest";

import { renderCounter } from "../test/render-count.tsx";
import { DialogTitle } from "./components/dialog/dialog-parts.tsx";
import { Dialog, DialogContent, DialogTrigger } from "./components/dialog/dialog.tsx";
import { DropdownMenuItem } from "./components/dropdown-menu/dropdown-menu-items.tsx";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "./components/dropdown-menu/dropdown-menu.tsx";
import { Toaster } from "./components/sonner/sonner.tsx";

afterEach(() => {
  act(() => {
    toast.dismiss();
  });
  cleanup();
});

const counter = renderCounter();
const { Counted } = counter;
const countsAfter = counter.after;

const button = (name: string): HTMLElement => screen.getByRole("button", { name });

test("dialog: open and close; the body renders once, on open", async () => {
  render(
    <Counted id="dialog">
      <Dialog>
        <DialogTrigger>Edit</DialogTrigger>
        <DialogContent>
          <DialogTitle>Edit</DialogTitle>
          <Counted id="body">body</Counted>
        </DialogContent>
      </Dialog>
    </Counted>,
  );

  // Radix 1.9 saves one render.
  await expect(countsAfter(() => fireEvent.click(button("Edit")))).resolves.toStrictEqual({ dialog: 4, body: 1 });
  await expect(
    countsAfter(() => fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })),
  ).resolves.toStrictEqual({ dialog: 3 });
});

test("dropdown menu: open and close", async () => {
  render(
    <Counted id="menu">
      <DropdownMenu>
        <DropdownMenuTrigger>Options</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Profile</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Counted>,
  );

  // Radix 1.9 saves one render.
  await expect(countsAfter(() => fireEvent.keyDown(button("Options"), { key: "Enter" }))).resolves.toStrictEqual({
    menu: 4,
  });
  await expect(
    countsAfter(() => fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" })),
  ).resolves.toStrictEqual({ menu: 3 });
});

test("toaster: a toast renders the toaster only", async () => {
  render(
    <>
      <Counted id="toaster">
        <Toaster />
      </Counted>
      <Counted id="page">page</Counted>
    </>,
  );

  await expect(
    countsAfter(async () => {
      act(() => {
        toast("Saved");
      });
      await screen.findByText("Saved");
    }),
  ).resolves.toStrictEqual({ toaster: 3 });
});
