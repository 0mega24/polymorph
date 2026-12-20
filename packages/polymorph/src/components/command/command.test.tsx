// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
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

function Launcher(
  props: Partial<CommandProps> & { onCopy?: () => void; onOpenChange?: (open: boolean) => void },
): ReactElement {
  const { onCopy, ...rest } = props;
  return (
    <Command open onOpenChange={vi.fn<(open: boolean) => void>()} label="Launcher" {...rest}>
      <CommandInput placeholder="Search" />
      <CommandList emptyText="Nothing.">
        <CommandItem onSecondarySelect={onCopy ?? vi.fn<() => void>()} secondaryLabel="Copy URL">
          Orders
        </CommandItem>
        <CommandItem>Invoices</CommandItem>
        <CommandItem action>Restart webdb</CommandItem>
        <CommandItem action>Wake nas</CommandItem>
      </CommandList>
    </Command>
  );
}

function TypeToOpenHost(): ReactElement {
  const [open, setOpen] = useState(false);
  return <Launcher open={open} typeToOpen onOpenChange={setOpen} />;
}

test("typeToOpen opens the dialog with the key as the query", () => {
  const onOpenChange = vi.fn<(open: boolean) => void>();
  render(<Launcher open={false} typeToOpen onOpenChange={onOpenChange} />);

  expect(fireEvent.keyDown(document.body, { key: "o" })).toBe(false);
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
});

test("typeToOpen keeps the key as the query after the dialog opens", () => {
  render(<TypeToOpenHost />);
  fireEvent.keyDown(document.body, { key: "o" });

  expect(input().value).toBe("o");
});

test("typeToOpen ignores an input, Ctrl, Space, a long key and a missing prop", () => {
  const onOpenChange = vi.fn<(open: boolean) => void>();
  const { rerender } = render(
    <div>
      <textarea aria-label="Notes" />
      <Launcher open={false} typeToOpen onOpenChange={onOpenChange} />
    </div>,
  );
  fireEvent.keyDown(screen.getByLabelText("Notes"), { key: "o" });
  fireEvent.keyDown(document.body, { key: "o", ctrlKey: true });
  fireEvent.keyDown(document.body, { key: " " });
  fireEvent.keyDown(document.body, { key: "Enter" });

  expect(onOpenChange).not.toHaveBeenCalled();

  rerender(<Launcher open={false} onOpenChange={onOpenChange} />);
  fireEvent.keyDown(document.body, { key: "o" });

  expect(onOpenChange).not.toHaveBeenCalled();
});

test("normal mode hides action items and > shows only them, matching after the >", () => {
  render(<Launcher />);

  expect(names()).toStrictEqual(["OrdersTabCopy URL", "Invoices"]);

  type(">");

  expect(names()).toStrictEqual(["Restart webdb", "Wake nas"]);

  type("> wake");

  expect(names()).toStrictEqual(["Wake nas"]);
});

test("filter false leaves the modes to the app", () => {
  render(<Launcher filter={false} />);
  type(">");

  expect(names()).toStrictEqual(["OrdersTabCopy URL", "Invoices", "Restart webdb", "Wake nas"]);
});

test("tab runs the secondary action of the active item and the hint shows only there", () => {
  const onCopy = vi.fn<() => void>();
  render(<Launcher onCopy={onCopy} />);

  expect(screen.getByRole("option", { name: /Orders/u }).textContent).toBe("OrdersTabCopy URL");
  expect(screen.getByText("Copy URL").closest("[role=option]")?.textContent).toContain("Orders");
  expect(screen.getAllByText("Tab")).toHaveLength(1);

  expect(fireEvent.keyDown(input(), { key: "Tab" })).toBe(false);
  expect(onCopy).toHaveBeenCalledExactlyOnceWith();

  fireEvent.keyDown(input(), { key: "Tab", shiftKey: true });

  expect(onCopy).toHaveBeenCalledExactlyOnceWith();

  key("ArrowDown");

  expect(screen.queryByText("Copy URL")).toBeNull();

  fireEvent.keyDown(input(), { key: "Tab" });

  expect(onCopy).toHaveBeenCalledExactlyOnceWith();
});
