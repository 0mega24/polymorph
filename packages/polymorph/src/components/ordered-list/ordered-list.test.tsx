// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { OrderedList, OrderedListItem } from "./ordered-list.tsx";

afterEach(cleanup);

function move(list: readonly string[], from: number, to: number): string[] {
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item ?? "");
  return next;
}

// The app keeps the order and writes the message, as a real admin page does.
function Steps(): ReactElement {
  const [steps, setSteps] = useState(["Build", "Test", "Deploy"]);
  const [message, setMessage] = useState("");
  const moveTo = (from: number, to: number): void => {
    setSteps(move(steps, from, to));
    setMessage(`${steps[from]} is now step ${to + 1} of ${steps.length}`);
  };
  return (
    <OrderedList aria-label="Steps" message={message}>
      {steps.map((step, index) => (
        <OrderedListItem
          key={step}
          labels={{ up: `Move ${step} up`, down: `Move ${step} down` }}
          onMoveUp={
            index > 0
              ? () => {
                  moveTo(index, index - 1);
                }
              : undefined
          }
          onMoveDown={
            index < steps.length - 1
              ? () => {
                  moveTo(index, index + 1);
                }
              : undefined
          }
        >
          {step}
        </OrderedListItem>
      ))}
    </OrderedList>
  );
}

const order = (): string[] => screen.getAllByRole("listitem").map((item) => item.textContent);

test("renders a named ordered list of rows and an empty polite status", () => {
  render(<Steps />);

  expect(screen.getByRole("list", { name: "Steps" }).tagName).toBe("OL");
  expect(order()).toStrictEqual(["Build", "Test", "Deploy"]);
  expect(screen.getByRole("status").textContent).toBe("");
  expect(screen.getAllByRole("listitem")[0]?.dataset["slot"]).toBe("ordered-list-item");
});

test("the first row cannot move up and the last row cannot move down", () => {
  render(<Steps />);

  expect(screen.getByRole("button", { name: "Move Build up" }).hasAttribute("disabled")).toBe(true);
  expect(screen.getByRole("button", { name: "Move Deploy down" }).hasAttribute("disabled")).toBe(true);
  expect(screen.getByRole("button", { name: "Move Test up" }).hasAttribute("disabled")).toBe(false);
});

test("a move button moves the row and the status says where it went", () => {
  render(<Steps />);

  fireEvent.click(screen.getByRole("button", { name: "Move Deploy up" }));

  expect(order()).toStrictEqual(["Build", "Deploy", "Test"]);
  expect(screen.getByRole("status").textContent).toBe("Deploy is now step 2 of 3");
});

test("focus stays on the moved row, on the other button when its own turns off", () => {
  render(<Steps />);

  screen.getByRole("button", { name: "Move Deploy up" }).focus();
  fireEvent.click(screen.getByRole("button", { name: "Move Deploy up" }));

  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Move Deploy up" }));

  fireEvent.click(screen.getByRole("button", { name: "Move Deploy up" }));

  expect(order()).toStrictEqual(["Deploy", "Build", "Test"]);
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Move Deploy down" }));
});

test("alt+ArrowUp and Alt+ArrowDown on a move button move the row; a plain arrow does not", () => {
  const onMoveUp = vi.fn<() => void>();
  const onMoveDown = vi.fn<() => void>();
  render(
    <OrderedList aria-label="Steps" message="">
      <OrderedListItem labels={{ up: "Up", down: "Down" }} onMoveUp={onMoveUp} onMoveDown={onMoveDown}>
        Test
      </OrderedListItem>
    </OrderedList>,
  );
  const button = screen.getByRole("button", { name: "Down" });

  fireEvent.keyDown(button, { key: "ArrowDown" });

  expect(onMoveDown).not.toHaveBeenCalled();

  fireEvent.keyDown(button, { key: "ArrowDown", altKey: true });

  expect(onMoveDown).toHaveBeenCalledWith();

  fireEvent.keyDown(button, { key: "ArrowUp", altKey: true });

  expect(onMoveUp).toHaveBeenCalledWith();
});
