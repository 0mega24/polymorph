// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import type { DateRange } from "../../lib/date.ts";
import { FieldLabel } from "../field/field.tsx";
import { DateRangePicker } from "./date-range-picker.tsx";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };
// The ICU range text uses thin spaces around the dash.
const march3to9 = "Mar 3 – 9, 2025";
const given = { start: "2025-03-03", end: "2025-03-09" };

afterEach(cleanup);

const trigger = (): HTMLElement => screen.getByRole("button", { name: /Pick dates|2025/u });
const hidden = (container: HTMLElement): HTMLInputElement[] => [
  ...container.querySelectorAll<HTMLInputElement>('input[type="hidden"]'),
];
const values = (container: HTMLElement): string[] => hidden(container).map((input) => input.value);
const mar = (day: number, weekday: string): HTMLElement =>
  screen.getByRole("button", { name: `${weekday}, March ${day}, 2025` });

test("shows the placeholder, then the formatted range", () => {
  const { rerender } = render(
    <DateRangePicker name={["from", "to"]} locale="en-US" labels={labels} placeholder="Pick dates" />,
  );

  expect(trigger().textContent).toBe("Pick dates");
  expect(trigger().dataset["slot"]).toBe("date-range-picker");

  rerender(
    <DateRangePicker name={["from", "to"]} locale="en-US" labels={labels} placeholder="Pick dates" value={given} />,
  );

  expect(trigger().textContent).toBe(march3to9);
});

test("an invalid value shows the placeholder and posts empty strings", () => {
  const { container } = render(
    <DateRangePicker
      name={["from", "to"]}
      locale="en-US"
      labels={labels}
      placeholder="Pick dates"
      value={{ start: "2025-03-03", end: "2025-02-30" }}
    />,
  );

  expect(trigger().textContent).toBe("Pick dates");
  expect(values(container)).toStrictEqual(["", ""]);
});

test("a range that ends before it starts counts as no range", () => {
  const { container } = render(
    <DateRangePicker
      name={["from", "to"]}
      locale="en-US"
      labels={labels}
      placeholder="Pick dates"
      value={{ start: "2025-03-09", end: "2025-03-03" }}
    />,
  );

  expect(trigger().textContent).toBe("Pick dates");
  expect(values(container)).toStrictEqual(["", ""]);
});

test("opens on click and focuses the start day", () => {
  render(<DateRangePicker locale="en-US" labels={labels} placeholder="Pick dates" defaultValue={given} />);
  fireEvent.click(trigger());

  expect(document.querySelector('[data-slot="date-range-picker-content"]')).not.toBeNull();
  expect(document.activeElement).toBe(mar(3, "Monday"));
});

test("two picks in either order call onValueChange, close and fill both inputs", () => {
  const onValueChange = vi.fn<(range: DateRange) => void>();
  const { container } = render(
    <DateRangePicker
      name={["from", "to"]}
      locale="en-US"
      labels={labels}
      placeholder="Pick dates"
      defaultValue={given}
      onValueChange={onValueChange}
    />,
  );

  expect(hidden(container).map((input) => input.name)).toStrictEqual(["from", "to"]);
  expect(values(container)).toStrictEqual(["2025-03-03", "2025-03-09"]);

  fireEvent.click(trigger());
  fireEvent.click(mar(20, "Thursday"));

  expect(onValueChange).not.toHaveBeenCalled();
  expect(screen.getByRole("grid")).toBeDefined();

  fireEvent.click(mar(12, "Wednesday"));

  expect(onValueChange).toHaveBeenCalledWith({ start: "2025-03-12", end: "2025-03-20" });
  expect(screen.queryByRole("grid")).toBeNull();
  expect(values(container)).toStrictEqual(["2025-03-12", "2025-03-20"]);
  expect(trigger().textContent).toBe("Mar 12 – 20, 2025");
});

function Host(): ReactElement {
  const [value, setValue] = useState<DateRange>(given);
  return (
    <DateRangePicker
      name={["from", "to"]}
      locale="en-US"
      labels={labels}
      placeholder="Pick dates"
      value={value}
      onValueChange={setValue}
    />
  );
}

test("a controlled value changes only through the parent", () => {
  const { container } = render(<Host />);

  fireEvent.click(trigger());
  fireEvent.click(mar(12, "Wednesday"));
  fireEvent.click(mar(20, "Thursday"));

  expect(values(container)).toStrictEqual(["2025-03-12", "2025-03-20"]);
  expect(screen.queryByRole("grid")).toBeNull();
});

test("one pick then escape changes nothing", () => {
  const onValueChange = vi.fn<(range: DateRange) => void>();
  const { container } = render(
    <DateRangePicker
      name={["from", "to"]}
      locale="en-US"
      labels={labels}
      placeholder="Pick dates"
      defaultValue={given}
      onValueChange={onValueChange}
    />,
  );
  fireEvent.click(trigger());
  fireEvent.click(mar(12, "Wednesday"));
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

  expect(screen.queryByRole("grid")).toBeNull();
  expect(onValueChange).not.toHaveBeenCalled();
  expect(values(container)).toStrictEqual(["2025-03-03", "2025-03-09"]);
});

test("the rest props land on the trigger and FieldLabel names it", () => {
  render(
    <>
      <FieldLabel htmlFor="period">Period</FieldLabel>
      <DateRangePicker id="period" aria-invalid labels={labels} placeholder="Pick dates" />
    </>,
  );
  const button = screen.getByRole("button", { name: /Period/u });

  expect(button.id).toBe("period");
  expect(button.getAttribute("aria-invalid")).toBe("true");
});

test("portals the popover into the given container", () => {
  const host = document.createElement("div");
  document.body.append(host);
  render(<DateRangePicker container={host} locale="en-US" labels={labels} placeholder="Pick dates" />);
  fireEvent.click(trigger());

  expect(host.querySelector('[data-slot="date-range-picker-content"]')).not.toBeNull();

  host.remove();
});
