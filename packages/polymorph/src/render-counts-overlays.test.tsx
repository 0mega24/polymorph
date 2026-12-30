// @vitest-environment happy-dom
// The most commits a user action may cause in the interactive parts. More is a regression to look at (an unstable
// context value, state set twice); fewer is fine, so a faster Radix does not fail. The parts named must be exactly the
// ones that rendered.
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { toast } from "sonner";
import { afterEach, expect, test } from "vitest";

import { overLimit, renderCounter } from "../test/render-count.tsx";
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

  expect(overLimit(await countsAfter(() => fireEvent.click(button("Edit"))), { dialog: 4, body: 1 })).toStrictEqual([]);
  expect(
    overLimit(await countsAfter(() => fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" })), {
      dialog: 3,
    }),
  ).toStrictEqual([]);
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

  expect(
    overLimit(await countsAfter(() => fireEvent.keyDown(button("Options"), { key: "Enter" })), {
      menu: 4,
    }),
  ).toStrictEqual([]);
  expect(
    overLimit(await countsAfter(() => fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" })), { menu: 3 }),
  ).toStrictEqual([]);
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

  const counts = await countsAfter(async () => {
    act(() => {
      toast("Saved");
    });
    await screen.findByText("Saved");
  });

  expect(overLimit(counts, { toaster: 3 })).toStrictEqual([]);
});
