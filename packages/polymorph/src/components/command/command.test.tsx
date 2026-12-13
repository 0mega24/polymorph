// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { CommandGroup, CommandInput, CommandItem, CommandList } from "./command-parts.tsx";
import { Command } from "./command.tsx";
import type { CommandProps } from "./command.tsx";

afterEach(cleanup);

function Example(props: Partial<CommandProps> & { onPick?: (name: string) => void }): ReactElement {
  const { onPick, ...rest } = props;
  return (
    <Command open onOpenChange={vi.fn<(open: boolean) => void>()} label="Command palette" {...rest}>
      <CommandInput placeholder="Search commands" />
      <CommandList emptyText="No command matches.">
        <CommandGroup label="Go to">
          <CommandItem asChild textValue="Orders">
            <a href="/orders">Orders</a>
          </CommandItem>
        </CommandGroup>
        <CommandGroup label="Actions">
          <CommandItem
            keys={["Ctrl", "N"]}
            onSelect={() => {
              onPick?.("new");
            }}
          >
            New order
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onPick?.("off");
            }}
            disabled
          >
            Archive all
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onPick?.("out");
            }}
          >
            Sign out
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

const input = (): HTMLInputElement => screen.getByRole<HTMLInputElement>("combobox");
const type = (text: string): void => {
  fireEvent.change(input(), { target: { value: text } });
};
const key = (name: string): void => {
  fireEvent.keyDown(input(), { key: name });
};
const active = (): string | undefined =>
  screen.getAllByRole("option").find((option) => option.id === input().getAttribute("aria-activedescendant"))
    ?.textContent;
const names = (): string[] => screen.queryAllByRole("option").map((option) => option.textContent ?? "");

test("the dialog is named by label and holds a combobox over a listbox", () => {
  render(<Example />);

  expect(screen.getByRole("dialog", { name: "Command palette" }).tagName).toBe("DIV");
  expect(input().getAttribute("aria-expanded")).toBe("true");
  expect(input().getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  expect(names()).toStrictEqual(["Orders", "New orderCtrlN", "Archive all", "Sign out"]);
  expect(document.querySelector("[data-slot=command-item]")).not.toBeNull();
  expect(document.querySelector("[data-slot=command-input]")).not.toBeNull();
  expect(document.querySelector("[data-slot=command-list]")).not.toBeNull();
  expect(screen.getByRole("group", { name: "Go to" }).dataset["slot"]).toBe("combobox-group");
});

test("typing filters the items and hides an empty group", () => {
  render(<Example />);
  type("SIGN");

  expect(names()).toStrictEqual(["Sign out"]);

  // The CSS hides a group without options; happy-dom runs no CSS, so check the rule and the options.
  const group = screen.getByRole("group", { name: "Go to" });

  expect(group.className).toContain("not-has-[[role=option]]:hidden");
  expect(group.querySelector("[role=option]")).toBeNull();
});

test("the empty text shows when nothing matches", () => {
  render(<Example />);
  type("zzz");

  expect(screen.getByText("No command matches.").tagName).toBe("P");
});

test("arrow keys move the active option, skip a disabled item and Enter selects it", () => {
  const onPick = vi.fn<(name: string) => void>();
  render(<Example onPick={onPick} />);

  expect(active()).toBe("Orders");

  key("ArrowDown");

  expect(active()).toBe("New orderCtrlN");

  key("ArrowDown");

  expect(active()).toBe("Sign out");

  key("ArrowUp");
  key("Enter");

  expect(onPick).toHaveBeenCalledExactlyOnceWith("new");
});

test("a click selects, and a disabled item ignores it", () => {
  const onPick = vi.fn<(name: string) => void>();
  render(<Example onPick={onPick} />);
  fireEvent.click(screen.getByText("Archive all"));

  expect(onPick).not.toHaveBeenCalled();

  fireEvent.click(screen.getByText("Sign out"));

  expect(onPick).toHaveBeenCalledExactlyOnceWith("out");
});

test("asChild renders the link as the option and Enter clicks it", () => {
  render(<Example />);
  const link = screen.getByRole("option", { name: "Orders" });
  const onClick = vi.fn<(event: MouseEvent) => void>((event) => {
    event.preventDefault();
  });
  link.addEventListener("click", onClick);

  expect(link.tagName).toBe("A");
  expect(link.getAttribute("href")).toBe("/orders");

  key("Enter");

  expect(onClick).toHaveBeenCalledExactlyOnceWith(expect.any(MouseEvent));
});

test("onQueryChange runs for each typed query, and closing clears the query", () => {
  const onQueryChange = vi.fn<(query: string) => void>();
  const { rerender } = render(<Example onQueryChange={onQueryChange} />);
  type("ne");

  expect(onQueryChange).toHaveBeenLastCalledWith("ne");

  rerender(<Example onQueryChange={onQueryChange} open={false} />);
  rerender(<Example onQueryChange={onQueryChange} />);

  expect(input().value).toBe("");
  expect(onQueryChange).toHaveBeenLastCalledWith("");
});

test("the shortcut toggles with the right value, ignores other keys and stops after unmount", () => {
  const onOpenChange = vi.fn<(open: boolean) => void>();
  const { rerender, unmount } = render(<Example shortcut="mod+k" onOpenChange={onOpenChange} />);
  fireEvent.keyDown(document, { key: "k", ctrlKey: true });

  expect(onOpenChange).toHaveBeenLastCalledWith(false);

  rerender(<Example shortcut="mod+k" onOpenChange={onOpenChange} open={false} />);
  fireEvent.keyDown(document, { key: "k", metaKey: true });

  expect(onOpenChange).toHaveBeenLastCalledWith(true);

  onOpenChange.mockClear();
  fireEvent.keyDown(document, { key: "k", ctrlKey: true, shiftKey: true });
  fireEvent.keyDown(document, { key: "k" });

  expect(onOpenChange).not.toHaveBeenCalled();

  unmount();
  fireEvent.keyDown(document, { key: "k", ctrlKey: true });

  expect(onOpenChange).not.toHaveBeenCalled();
});

test("the shortcut calls preventDefault", () => {
  render(<Example shortcut="mod+k" />);

  expect(fireEvent.keyDown(document, { key: "k", ctrlKey: true })).toBe(false);
});
