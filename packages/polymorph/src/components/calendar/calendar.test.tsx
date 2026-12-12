// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import type { DateRange } from "../../lib/date.ts";
import { Calendar } from "./calendar.tsx";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 1, 11)); // Wed 11 Feb 2026
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const caption = (container: HTMLElement): string =>
  container.querySelector('[data-slot="calendar-caption"]')?.textContent ?? "";
const day = (iso: string): HTMLElement => {
  const [year = "", month = "", date = ""] = iso.split("-");
  const label = new Intl.DateTimeFormat("en-US", { dateStyle: "full" }).format(
    new Date(Number(year), Number(month) - 1, Number(date)),
  );
  return screen.getByRole("button", { name: label });
};
const focusedDay = (): HTMLElement => {
  const buttons = screen.getAllByRole("button").filter((button) => button.getAttribute("tabindex") === "0");
  const [button] = buttons;

  expect(buttons).toHaveLength(1);

  if (button === undefined) {
    throw new Error("no day in the tab order");
  }

  return button;
};

test("every part has its data-slot", () => {
  const { container } = render(<Calendar mode="single" locale="en-US" labels={labels} />);
  for (const slot of ["calendar", "calendar-header", "calendar-caption", "calendar-grid"]) {
    expect(container.querySelector(`[data-slot="${slot}"]`)).not.toBeNull();
  }

  expect(container.querySelectorAll('[data-slot="calendar-nav"]')).toHaveLength(2);
  expect(container.querySelectorAll('[data-slot="calendar-day"]')).toHaveLength(28);
});

test("weekday headers follow weekStartsOn", () => {
  const { container, rerender } = render(<Calendar mode="single" locale="en-US" labels={labels} />);
  const heads = (): (string | null)[] => [...container.querySelectorAll("th")].map((th) => th.getAttribute("abbr"));

  expect(heads()[0]).toBe("Sunday");

  rerender(<Calendar mode="single" locale="en-US" weekStartsOn={1} labels={labels} />);

  expect(heads()[0]).toBe("Monday");
  expect(heads()[6]).toBe("Sunday");
});

test("locale changes the caption", () => {
  const { container, rerender } = render(<Calendar mode="single" locale="en-US" labels={labels} />);

  expect(caption(container)).toBe("February 2026");

  rerender(<Calendar mode="single" locale="fr-FR" labels={labels} />);

  expect(caption(container)).toBe("février 2026");
});

test("a click selects (uncontrolled)", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(<Calendar mode="single" locale="en-US" labels={labels} onValueChange={onValueChange} />);
  fireEvent.click(day("2026-02-14"));

  expect(onValueChange).toHaveBeenCalledWith("2026-02-14");
  expect(day("2026-02-14").parentElement?.getAttribute("aria-selected")).toBe("true");
  expect(day("2026-02-14").dataset["selected"]).toBe("true");
});

test("a click selects (controlled): the value decides", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(<Calendar mode="single" locale="en-US" value="2026-02-02" labels={labels} onValueChange={onValueChange} />);
  fireEvent.click(day("2026-02-14"));

  expect(onValueChange).toHaveBeenCalledWith("2026-02-14");
  expect(day("2026-02-14").dataset["selected"]).toBeUndefined();
  expect(day("2026-02-02").dataset["selected"]).toBe("true");
});

test("today has aria-current, and only one day is in the tab order", () => {
  render(<Calendar mode="single" locale="en-US" labels={labels} />);

  expect(day("2026-02-11").getAttribute("aria-current")).toBe("date");
  expect(focusedDay()).toBe(day("2026-02-11"));
});

test("an invalid value counts as no value: the month of today", () => {
  const { container } = render(<Calendar mode="single" locale="en-US" value="2026-02-30" labels={labels} />);

  expect(caption(container)).toBe("February 2026");
  expect(container.querySelector("[data-selected]")).toBeNull();
});

test("without a value it opens on the nearest day inside min and max, not on today", () => {
  const { container, unmount } = render(
    <Calendar mode="single" locale="en-US" min="2025-03-01" max="2025-03-31" labels={labels} />,
  );

  expect(caption(container)).toBe("March 2025");
  expect(focusedDay()).toBe(day("2025-03-31"));

  unmount();
  render(<Calendar mode="single" locale="en-US" min="2026-05-10" labels={labels} />);

  expect(focusedDay()).toBe(day("2026-05-10"));
});

test("the value sets the shown month", () => {
  const { container } = render(<Calendar mode="single" locale="en-US" defaultValue="2025-03-10" labels={labels} />);

  expect(caption(container)).toBe("March 2025");
  expect(focusedDay()).toBe(day("2025-03-10"));
});

const keys: [string, Record<string, boolean>, string][] = [
  ["ArrowRight", {}, "2026-02-12"],
  ["ArrowLeft", {}, "2026-02-10"],
  ["ArrowDown", {}, "2026-02-18"],
  ["ArrowUp", {}, "2026-02-04"],
  ["PageDown", {}, "2026-03-11"],
  ["PageUp", {}, "2026-01-11"],
  ["PageDown", { shiftKey: true }, "2027-02-11"],
  ["PageUp", { shiftKey: true }, "2025-02-11"],
  ["Home", {}, "2026-02-08"],
  ["End", {}, "2026-02-14"],
];

test.each(keys)("%s %j moves focus to %s", (key, modifiers, target) => {
  render(<Calendar mode="single" locale="en-US" labels={labels} />);
  fireEvent.keyDown(day("2026-02-11"), { key, ...modifiers });

  expect(focusedDay()).toBe(day(target));
  expect(document.activeElement).toBe(focusedDay());
});

test("keys move focus on the weekStartsOn week", () => {
  render(<Calendar mode="single" locale="en-US" weekStartsOn={1} labels={labels} />);
  fireEvent.keyDown(day("2026-02-11"), { key: "Home" });

  expect(focusedDay()).toBe(day("2026-02-09"));

  fireEvent.keyDown(focusedDay(), { key: "End" });

  expect(focusedDay()).toBe(day("2026-02-15"));
});

test("pageUp changes the caption", () => {
  const { container } = render(<Calendar mode="single" locale="en-US" labels={labels} />);
  fireEvent.keyDown(day("2026-02-11"), { key: "PageUp" });

  expect(caption(container)).toBe("January 2026");
});

test("in a right-to-left grid, Right moves to the day before", () => {
  render(
    <div style={{ direction: "rtl" }}>
      <Calendar mode="single" locale="ar-EG" labels={labels} />
    </div>,
  );
  const start = focusedDay();
  fireEvent.keyDown(start, { key: "ArrowRight" });

  expect(focusedDay().closest("td")).toBe(start.closest("td")?.previousElementSibling);
});

test("previous and next buttons change the month", () => {
  const { container } = render(<Calendar mode="single" locale="en-US" labels={labels} />);
  fireEvent.click(screen.getByRole("button", { name: "Next month" }));

  expect(caption(container)).toBe("March 2026");

  fireEvent.click(screen.getByRole("button", { name: "Previous month" }));
  fireEvent.click(screen.getByRole("button", { name: "Previous month" }));

  expect(caption(container)).toBe("January 2026");
});

test("min, max and disabled() block a pick and disable the nav button", () => {
  const onValueChange = vi.fn<(value: string) => void>();
  render(
    <Calendar
      mode="single"
      locale="en-US"
      labels={labels}
      min="2026-02-05"
      max="2026-02-20"
      disabled={(iso) => iso === "2026-02-10"}
      onValueChange={onValueChange}
    />,
  );
  for (const iso of ["2026-02-04", "2026-02-21", "2026-02-10"]) {
    expect(day(iso).getAttribute("aria-disabled")).toBe("true");

    fireEvent.click(day(iso));
  }

  expect(onValueChange).not.toHaveBeenCalled();

  fireEvent.click(day("2026-02-12"));

  expect(onValueChange).toHaveBeenCalledWith("2026-02-12");
  expect(screen.getByRole("button", { name: "Previous month" })).toHaveProperty("disabled", true);
  expect(screen.getByRole("button", { name: "Next month" })).toHaveProperty("disabled", true);
});

test("a disabled day is still reachable with the arrow keys", () => {
  render(<Calendar mode="single" locale="en-US" labels={labels} disabled={(iso) => iso === "2026-02-12"} />);
  fireEvent.keyDown(day("2026-02-11"), { key: "ArrowRight" });

  expect(focusedDay()).toBe(day("2026-02-12"));
});

function Range({ onValueChange }: { onValueChange: (range: DateRange) => void }): ReactElement {
  const [value, setValue] = useState<DateRange>();
  return (
    <Calendar
      mode="range"
      locale="en-US"
      labels={labels}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
    />
  );
}

test("range: two picks in order, with a preview between", () => {
  const onValueChange = vi.fn<(range: DateRange) => void>();
  render(<Range onValueChange={onValueChange} />);
  fireEvent.click(day("2026-02-10"));

  expect(day("2026-02-10").dataset["rangeStart"]).toBe("true");
  expect(onValueChange).not.toHaveBeenCalled();

  fireEvent.mouseEnter(day("2026-02-13"));

  expect(day("2026-02-11").dataset["inRange"]).toBe("true");
  expect(day("2026-02-12").dataset["inRange"]).toBe("true");
  expect(day("2026-02-14").dataset["inRange"]).toBeUndefined();
  // A preview is not a selection yet: screen readers must not hear "selected".
  expect(day("2026-02-12").parentElement?.getAttribute("aria-selected")).toBeNull();

  fireEvent.click(day("2026-02-13"));

  expect(onValueChange).toHaveBeenCalledWith({ start: "2026-02-10", end: "2026-02-13" });
  expect(day("2026-02-10").parentElement?.getAttribute("aria-selected")).toBe("true");
  expect(day("2026-02-13").dataset["rangeEnd"]).toBe("true");
  expect(day("2026-02-12").parentElement?.getAttribute("aria-selected")).toBe("true");
});

test("range: a second pick before the first is the start", () => {
  const onValueChange = vi.fn<(range: DateRange) => void>();
  render(<Range onValueChange={onValueChange} />);
  fireEvent.click(day("2026-02-13"));
  fireEvent.focus(day("2026-02-10"));

  expect(day("2026-02-11").dataset["inRange"]).toBe("true");

  fireEvent.click(day("2026-02-10"));

  expect(onValueChange).toHaveBeenCalledWith({ start: "2026-02-10", end: "2026-02-13" });
});

test("range: a default value shows its marks and starts in its month", () => {
  const { container } = render(
    <Calendar mode="range" locale="en-US" labels={labels} defaultValue={{ start: "2025-03-03", end: "2025-03-05" }} />,
  );

  expect(caption(container)).toBe("March 2025");
  expect(day("2025-03-03").dataset["rangeStart"]).toBe("true");
  expect(day("2025-03-04").dataset["inRange"]).toBe("true");
  expect(day("2025-03-05").dataset["rangeEnd"]).toBe("true");
});
