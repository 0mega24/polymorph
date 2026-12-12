// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { Tree, TreeItem } from "./tree.tsx";

afterEach(cleanup);

function Repo({ onValueChange, dir }: { onValueChange?: (value: string) => void; dir?: "rtl" }): ReactElement {
  return (
    <Tree aria-label="Repo" onValueChange={onValueChange} style={dir ? { direction: dir } : undefined}>
      <TreeItem value="src" label="src">
        <TreeItem value="main" label="main.ts" />
        <TreeItem value="lib" label="lib">
          <TreeItem value="deep" label="deep.ts" />
        </TreeItem>
      </TreeItem>
      <TreeItem value="readme" label="README.md" />
    </Tree>
  );
}

// An open folder's accessible name includes its children, so find the item by its own label.
function item(name: string): HTMLElement {
  const element = screen.getByText(name).closest<HTMLElement>('[role="treeitem"]');
  if (!element) {
    throw new Error(name);
  }
  return element;
}

function press(name: string, key: string): void {
  const element = item(name);
  act(() => {
    element.focus();
  });
  fireEvent.keyDown(element, { key });
}

function Controlled(): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <Tree aria-label="Controlled">
      <TreeItem value="a" label="a" expanded={open} onExpandedChange={setOpen}>
        <TreeItem value="b" label="b" />
      </TreeItem>
    </Tree>
  );
}

test("roles, aria-expanded on folders only, no aria-selected without onValueChange", () => {
  render(<Repo />);

  expect(screen.getByRole("tree")).toBeDefined();
  expect(item("src").getAttribute("aria-expanded")).toBe("false");
  expect(item("README.md").hasAttribute("aria-expanded")).toBe(false);
  expect(item("README.md").hasAttribute("aria-selected")).toBe(false);
});

test("aria-selected is set when the tree is selectable", () => {
  render(<Repo onValueChange={vi.fn<(value: string) => void>()} />);

  expect(item("README.md").getAttribute("aria-selected")).toBe("false");
});

test("closed children are not in the DOM", () => {
  render(<Repo />);

  expect(screen.queryByText("main.ts")).toBeNull();
});

test("right opens a closed folder, then moves to the first child", () => {
  render(<Repo />);
  press("src", "ArrowRight");

  expect(item("src").getAttribute("aria-expanded")).toBe("true");

  press("src", "ArrowRight");

  expect(document.activeElement).toBe(item("main.ts"));
});

test("left closes an open folder, then moves to the parent", () => {
  render(<Repo />);
  press("src", "ArrowRight");
  press("main.ts", "ArrowLeft");

  expect(document.activeElement).toBe(item("src"));

  press("src", "ArrowLeft");

  expect(item("src").getAttribute("aria-expanded")).toBe("false");
});

test("in RTL, Left opens and Right closes", () => {
  render(<Repo dir="rtl" />);
  press("src", "ArrowLeft");

  expect(item("src").getAttribute("aria-expanded")).toBe("true");

  press("src", "ArrowRight");

  expect(item("src").getAttribute("aria-expanded")).toBe("false");
});

test("enter selects and toggles a folder", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(<Repo onValueChange={onValueChange} />);
  press("src", "Enter");

  expect(onValueChange).toHaveBeenCalledWith("src");
  expect(item("src").getAttribute("aria-expanded")).toBe("true");
});

test("a click selects only the clicked item, not its parent", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(<Repo onValueChange={onValueChange} />);
  press("src", "ArrowRight");
  fireEvent.click(screen.getByText("main.ts"));

  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("main");
});

test("expanded and onExpandedChange control the folder", () => {
  render(<Controlled />);
  fireEvent.click(screen.getByText("a"));

  expect(item("a").getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("b")).toBeDefined();
});

test("arrowDown walks into an open folder", () => {
  render(<Repo />);
  press("src", "ArrowRight");
  press("src", "ArrowDown");

  expect(document.activeElement).toBe(item("main.ts"));
});
