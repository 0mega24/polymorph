// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./context-menu.tsx";

afterEach(cleanup);

function Example({ onSelect }: { onSelect?: () => void }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>Right-click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel inset>Actions</ContextMenuLabel>
        <ContextMenuGroup>
          <ContextMenuItem {...(onSelect ? { onSelect } : {})}>
            Rename
            <ContextMenuShortcut>F2</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem inset>Copy link</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

function open() {
  fireEvent.contextMenu(screen.getByText("Right-click here"));
  return screen.getByRole("menu");
}

test("right-click opens the menu with menu items and the context-menu variables", () => {
  render(<Example />);
  const menu = open();

  expect(menu.dataset["slot"]).toBe("context-menu-content");
  expect(menu.className).toContain("bg-popover");
  expect(menu.className).toContain("origin-(--radix-context-menu-content-transform-origin)");
  expect(menu.className).toContain("max-h-(--radix-context-menu-content-available-height)");
  expect(menu.className).not.toContain("radix-dropdown-menu");
  expect(screen.getAllByRole("menuitem")).toHaveLength(3);
  expect(screen.getByText("Right-click here").dataset["slot"]).toBe("context-menu-trigger");
});

test("selecting an item calls onSelect and closes the menu", () => {
  const onSelect = vi.fn<() => void>();
  render(<Example onSelect={onSelect} />);
  open();
  fireEvent.click(screen.getByRole("menuitem", { name: /Rename/u }));

  expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ type: "menu.itemSelect" }));
  expect(screen.queryByRole("menu")).toBeNull();
});

test("variant, inset and data-slot are applied to each part", () => {
  render(<Example />);
  open();
  const remove = screen.getByRole("menuitem", { name: "Delete" });
  const copy = screen.getByRole("menuitem", { name: "Copy link" });

  expect(remove.dataset["variant"]).toBe("destructive");
  expect(remove.dataset["slot"]).toBe("context-menu-item");
  expect(copy.dataset["inset"]).toBe("");
  expect(copy.className).toContain("ps-8");
  expect(screen.getByText("Actions").className).toContain("ps-8");
  expect(screen.getByText("Actions").dataset["slot"]).toBe("context-menu-label");
  expect(screen.getByText("F2").dataset["slot"]).toBe("context-menu-shortcut");
  expect(screen.getByRole("separator").dataset["slot"]).toBe("context-menu-separator");
  expect(screen.getByRole("group").dataset["slot"]).toBe("context-menu-group");
});
