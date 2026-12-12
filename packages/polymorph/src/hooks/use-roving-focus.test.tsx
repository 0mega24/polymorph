// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { useRovingFocus } from "./use-roving-focus.ts";

afterEach(cleanup);

const NAMES = ["alpha", "beta", "bravo", "delta"];

function List({ selected }: { selected?: string }) {
  const { group, item } = useRovingFocus();
  return (
    <div role="tree" aria-label="Names" data-testid="group" {...group}>
      {NAMES.map((name) => (
        <div key={name} role="treeitem" aria-selected={name === selected} {...item(name)}>
          {name}
        </div>
      ))}
    </div>
  );
}

function Nested() {
  const { group: props, item } = useRovingFocus();
  return (
    <div {...props}>
      <div {...item("outer")}>
        outer
        <div {...item("inner")}>inner</div>
      </div>
    </div>
  );
}

const group = () => screen.getByTestId("group");
const row = (name: string) => screen.getByText(name);

test("the group takes Tab until an item has had focus", () => {
  render(<List />);

  expect(group().tabIndex).toBe(0);
  expect(NAMES.map((name) => row(name).tabIndex)).toStrictEqual([-1, -1, -1, -1]);

  act(() => {
    row("bravo").focus();
  });

  expect(group().tabIndex).toBe(-1);
  expect(NAMES.map((name) => row(name).tabIndex)).toStrictEqual([-1, -1, 0, -1]);
});

test("focus on the group moves to the selected item, else the first", () => {
  const { rerender } = render(<List />);
  group().focus();

  expect(document.activeElement).toBe(row("alpha"));

  row("alpha").blur();
  rerender(<List selected="delta" />);
  group().focus();

  expect(document.activeElement).toBe(row("delta"));
});

test("arrows, Home and End move and stop at the ends", () => {
  render(<List />);
  row("beta").focus();

  fireEvent.keyDown(group(), { key: "ArrowDown" });

  expect(document.activeElement).toBe(row("bravo"));

  fireEvent.keyDown(group(), { key: "End" });
  fireEvent.keyDown(group(), { key: "ArrowDown" });

  expect(document.activeElement).toBe(row("delta"));

  fireEvent.keyDown(group(), { key: "Home" });
  fireEvent.keyDown(group(), { key: "ArrowUp" });

  expect(document.activeElement).toBe(row("alpha"));
});

test("a character jumps to the next match and wraps", () => {
  render(<List />);
  row("alpha").focus();

  fireEvent.keyDown(group(), { key: "b" });

  expect(document.activeElement).toBe(row("beta"));

  fireEvent.keyDown(group(), { key: "B" });

  expect(document.activeElement).toBe(row("bravo"));

  fireEvent.keyDown(group(), { key: "b" });

  expect(document.activeElement).toBe(row("beta"));
});

test("ctrl+key is ignored", () => {
  render(<List />);
  row("alpha").focus();

  const notPrevented = fireEvent.keyDown(group(), { key: "ArrowDown", ctrlKey: true });

  expect(notPrevented).toBe(true);
  expect(document.activeElement).toBe(row("alpha"));
});

test("focus on a nested item does not make its parent current", () => {
  render(<Nested />);

  act(() => {
    screen.getByText("inner").focus();
  });

  expect(screen.getByText("inner").tabIndex).toBe(0);
  expect(screen.getByText("outer").tabIndex).toBe(-1);
});
