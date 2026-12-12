// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { FieldLabel } from "../field/field.tsx";
import { DatePicker } from "./date-picker.tsx";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };

afterEach(cleanup);

const trigger = (): HTMLElement => screen.getByRole("button", { name: /Pick a date|2025/u });
const hidden = (container: HTMLElement): HTMLInputElement => {
  const input = container.querySelector<HTMLInputElement>('input[type="hidden"]');
  if (input === null) {
    throw new Error("no hidden input");
  }
  return input;
};
const march12 = (): HTMLElement => screen.getByRole("button", { name: "Wednesday, March 12, 2025" });

test("shows the placeholder, then the formatted value", () => {
  const { rerender } = render(<DatePicker name="due" locale="en-US" labels={labels} placeholder="Pick a date" />);

  expect(trigger().textContent).toBe("Pick a date");
  expect(trigger().dataset["slot"]).toBe("date-picker");

  rerender(<DatePicker name="due" locale="en-US" labels={labels} placeholder="Pick a date" value="2025-03-12" />);

  expect(trigger().textContent).toBe("Mar 12, 2025");
});

test("an invalid value shows the placeholder and posts nothing", () => {
  const { container } = render(
    <DatePicker name="due" locale="en-US" labels={labels} placeholder="Pick a date" value="2025-02-30" />,
  );

  expect(trigger().textContent).toBe("Pick a date");
  expect(container.querySelector<HTMLInputElement>('input[name="due"]')?.value).toBe("");
});

test("opens on click and focuses the selected day", () => {
  render(<DatePicker locale="en-US" labels={labels} placeholder="Pick a date" defaultValue="2025-03-12" />);
  fireEvent.click(trigger());

  expect(screen.getByRole("grid")).toBeDefined();
  expect(document.querySelector('[data-slot="date-picker-content"]')).not.toBeNull();
  expect(document.activeElement).toBe(march12());
});

test("a pick in uncontrolled mode calls onValueChange, closes and fills the hidden input", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  const { container } = render(
    <DatePicker
      name="due"
      locale="en-US"
      labels={labels}
      placeholder="Pick a date"
      defaultValue="2025-03-05"
      onValueChange={onValueChange}
    />,
  );

  expect(hidden(container).name).toBe("due");
  expect(hidden(container).value).toBe("2025-03-05");

  fireEvent.click(trigger());
  fireEvent.click(march12());

  expect(onValueChange).toHaveBeenCalledWith("2025-03-12");
  expect(screen.queryByRole("grid")).toBeNull();
  expect(hidden(container).value).toBe("2025-03-12");
  expect(trigger().textContent).toBe("Mar 12, 2025");
});

function Host(): ReactElement {
  const [value, setValue] = useState("2025-03-05");
  return (
    <DatePicker
      name="due"
      locale="en-US"
      labels={labels}
      placeholder="Pick a date"
      value={value}
      onValueChange={setValue}
    />
  );
}

test("a controlled value changes only through the parent", () => {
  const { container } = render(<Host />);

  fireEvent.click(trigger());
  fireEvent.click(march12());

  expect(hidden(container).value).toBe("2025-03-12");
  expect(screen.queryByRole("grid")).toBeNull();
});

test("escape closes without a change", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  const { container } = render(
    <DatePicker
      name="due"
      locale="en-US"
      labels={labels}
      placeholder="Pick a date"
      defaultValue="2025-03-05"
      onValueChange={onValueChange}
    />,
  );
  fireEvent.click(trigger());
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

  expect(screen.queryByRole("grid")).toBeNull();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(hidden(container).value).toBe("2025-03-05");
});

test("the rest props land on the trigger and FieldLabel names it", () => {
  render(
    <>
      <FieldLabel htmlFor="due-date">Due</FieldLabel>
      <DatePicker id="due-date" aria-invalid labels={labels} placeholder="Pick a date" />
    </>,
  );
  const button = screen.getByRole("button", { name: /Due/u });

  expect(button.id).toBe("due-date");
  expect(button.getAttribute("aria-invalid")).toBe("true");
});

test("portals the popover into the given container", () => {
  const host = document.createElement("div");
  document.body.append(host);
  render(<DatePicker container={host} locale="en-US" labels={labels} placeholder="Pick a date" />);
  fireEvent.click(trigger());

  expect(host.querySelector('[data-slot="date-picker-content"]')).not.toBeNull();

  host.remove();
});
