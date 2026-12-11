// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import {
  DropdownMenuCheckboxItem,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "./dropdown-menu-items.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu.tsx";

afterEach(cleanup);

function Example({ onSelect, container }: { onSelect?: () => void; container?: HTMLElement }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Options</DropdownMenuTrigger>
      <DropdownMenuContent {...(container ? { container } : {})}>
        <DropdownMenuLabel inset>Account</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem {...(onSelect ? { onSelect } : {})}>
            Profile
            <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem inset>Billing</DropdownMenuItem>
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Show toolbar</DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value="top">
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset>More</DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Archive</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function openWithKeyboard() {
  const trigger = screen.getByRole("button", { name: "Options" });
  fireEvent.keyDown(trigger, { key: "Enter" });
  return screen.getByRole("menu");
}

test("opens from the keyboard and closes with Escape", () => {
  render(<Example />);
  const menu = openWithKeyboard();

  expect(menu.dataset["slot"]).toBe("dropdown-menu-content");
  expect(menu.className).toContain("bg-popover");
  expect(menu.className).toContain("backdrop-blur-(--pm-surface-blur)");

  fireEvent.keyDown(menu, { key: "Escape" });

  expect(screen.queryByRole("menu")).toBeNull();
  expect(screen.getByRole("button", { name: "Options" }).getAttribute("aria-expanded")).toBe("false");
});

test("selecting an item calls onSelect and closes the menu", () => {
  const onSelect = vi.fn<() => void>();
  render(<Example onSelect={onSelect} />);
  openWithKeyboard();
  fireEvent.click(screen.getByRole("menuitem", { name: /Profile/u }));

  expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ type: "menu.itemSelect" }));
  expect(screen.queryByRole("menu")).toBeNull();
});

test("items are 44px on touch, variants and inset are applied, shortcuts hide on touch", () => {
  render(<Example />);
  openWithKeyboard();
  const profile = screen.getByRole("menuitem", { name: /Profile/u });

  expect(profile.className).toContain("pointer-coarse:min-h-11");
  expect(screen.getByText("⌘P").className).toContain("pointer-coarse:hidden");

  const billing = screen.getByRole("menuitem", { name: "Billing" });

  expect(billing.dataset["inset"]).toBe("");
  expect(billing.className).toContain("ps-8");

  const remove = screen.getByRole("menuitem", { name: "Delete" });

  expect(remove.dataset["variant"]).toBe("destructive");
  expect(remove.className).toContain("var(--destructive)");
  expect(screen.getByText("Account").className).toContain("ps-8");
});

test("checkbox and radio items report their state", () => {
  render(<Example />);
  openWithKeyboard();

  expect(screen.getByRole("menuitemcheckbox", { name: "Show toolbar" }).getAttribute("aria-checked")).toBe("true");
  expect(screen.getByRole("menuitemradio", { name: "Top" }).getAttribute("aria-checked")).toBe("true");
  expect(screen.getByRole("menuitemradio", { name: "Bottom" }).getAttribute("aria-checked")).toBe("false");
  expect(screen.getByRole("separator").dataset["slot"]).toBe("dropdown-menu-separator");
});

test("the sub menu opens with ArrowRight", () => {
  render(<Example />);
  openWithKeyboard();
  const more = screen.getByRole("menuitem", { name: "More" });

  expect(more.dataset["slot"]).toBe("dropdown-menu-sub-trigger");

  fireEvent.keyDown(more, { key: "ArrowRight" });

  screen.getByRole("menuitem", { name: "Archive" });

  expect(screen.getAllByRole("menu").at(-1)?.dataset["slot"]).toBe("dropdown-menu-sub-content");
});

test("portals into the given container", () => {
  const container = document.createElement("div");
  document.body.append(container);
  render(<Example container={container} />);
  openWithKeyboard();

  expect(container.querySelector('[data-slot="dropdown-menu-content"]')).not.toBeNull();

  container.remove();
});
