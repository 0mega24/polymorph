// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { NumberInput } from "./number-input.tsx";

afterEach(cleanup);

const labels = { decrementLabel: "Decrease", incrementLabel: "Increase" };
const dec = (): HTMLElement => screen.getByRole("button", { name: "Decrease" });
const inc = (): HTMLElement => screen.getByRole("button", { name: "Increase" });

function Controlled(): ReactElement {
  const [value, setValue] = useState("5");
  return (
    <NumberInput
      {...labels}
      aria-label="Count"
      min={0}
      max={6}
      value={value}
      onChange={(event) => {
        setValue(event.target.value);
      }}
    />
  );
}

test("renders a named spin field in a group with two named buttons that skip the tab order", () => {
  const { container } = render(<NumberInput {...labels} aria-label="Count" name="count" />);
  const input = screen.getByRole("spinbutton", { name: "Count" });

  expect(container.querySelector("[data-slot=number-input]")).not.toBeNull();
  expect(input.getAttribute("name")).toBe("count");
  expect(input.getAttribute("inputmode")).toBe("decimal");
  expect(dec().getAttribute("tabindex")).toBe("-1");
  expect(inc().getAttribute("tabindex")).toBe("-1");
  expect(dec().getAttribute("type")).toBe("button");
});

test("the buttons step an uncontrolled value and call onChange", () => {
  const onChange = vi.fn<() => void>();
  render(<NumberInput {...labels} aria-label="Count" defaultValue="2" step={0.5} onChange={onChange} />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");

  fireEvent.click(inc());

  expect(input.value).toBe("2.5");

  fireEvent.click(dec());
  fireEvent.click(dec());

  expect(input.value).toBe("1.5");
  expect(onChange).toHaveBeenCalledTimes(3);
});

test("a controlled value follows the buttons and stops at min and max", () => {
  render(<Controlled />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");

  fireEvent.click(inc());
  fireEvent.click(inc());

  expect(input.value).toBe("6");

  for (let i = 0; i < 8; i++) {
    fireEvent.click(dec());
  }

  expect(input.value).toBe("0");
});

test("both buttons are disabled with the input", () => {
  render(<NumberInput {...labels} aria-label="Count" disabled />);

  expect(dec().hasAttribute("disabled")).toBe(true);
  expect(inc().hasAttribute("disabled")).toBe(true);
});

test("the wheel never changes a focused field, and a blurred field lets the page scroll", () => {
  render(<NumberInput {...labels} aria-label="Count" defaultValue="3" />);
  const input = screen.getByRole<HTMLInputElement>("spinbutton");

  expect(fireEvent.wheel(input, { deltaY: -10 })).toBe(true);

  input.focus();

  expect(fireEvent.wheel(input, { deltaY: -10 })).toBe(false);
  expect(input.value).toBe("3");
});

test("className goes on the root", () => {
  const { container } = render(<NumberInput {...labels} aria-label="Count" className="custom" />);

  expect(container.querySelector("[data-slot=number-input]")?.className).toContain("custom");
});
