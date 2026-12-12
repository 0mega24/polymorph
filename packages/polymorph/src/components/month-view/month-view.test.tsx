// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { MonthView, MonthViewEvent } from "./month-view.tsx";

afterEach(cleanup);

const dayCells = (): HTMLElement[] => [...document.querySelectorAll<HTMLElement>("[data-slot=month-view-day]")];
const cellOf = (iso: string): HTMLElement | undefined =>
  dayCells().find((cell) => cell.querySelector(`time[datetime="${iso}"]`));
const eventsIn = (iso: string): string[] =>
  [...(cellOf(iso)?.querySelectorAll("[data-slot=month-view-event]") ?? [])].map((event) => event.textContent ?? "");

test("the parts carry their data-slots and the caption is the label", () => {
  render(
    <MonthView month="2026-12" label="December events">
      <MonthViewEvent date="2026-12-12" href="/e/1">
        Launch
      </MonthViewEvent>
    </MonthView>,
  );

  expect(screen.getByRole("table", { name: "December events" }).tagName).toBe("TABLE");
  expect(document.querySelector("[data-slot=month-view]")).not.toBeNull();
  expect(dayCells()).toHaveLength(31);
  expect(document.querySelector("a[data-slot=month-view-event]")?.getAttribute("href")).toBe("/e/1");
});

test.each([
  [0, "Sun", "Sunday"],
  [1, "Mon", "Monday"],
] as const)("weekStartsOn %i starts the header with %s", (weekStartsOn, first, long) => {
  render(<MonthView month="2026-12" label="l" locale="en-US" weekStartsOn={weekStartsOn} />);
  const headers = [...document.querySelectorAll("th")];

  expect(headers).toHaveLength(7);
  expect(headers[0]?.textContent).toBe(first);
  expect(headers[0]?.getAttribute("scope")).toBe("col");
  expect(headers[0]?.getAttribute("abbr")).toBe(long);
});

test("events land in the cell of their date; others are not rendered", () => {
  render(
    <MonthView month="2026-12" label="l">
      <MonthViewEvent date="2026-12-12">A</MonthViewEvent>
      <MonthViewEvent date="2026-12-12">B</MonthViewEvent>
      <MonthViewEvent date="2026-12-13">C</MonthViewEvent>
      <MonthViewEvent date="2026-11-30">Outside</MonthViewEvent>
      <MonthViewEvent date="2026-12-99">Invalid</MonthViewEvent>
      <p>Not an event</p>
    </MonthView>,
  );

  expect(eventsIn("2026-12-12")).toStrictEqual(["A", "B"]);
  expect(eventsIn("2026-12-13")).toStrictEqual(["C"]);
  expect(screen.queryByText("Outside")).toBeNull();
  expect(screen.queryByText("Invalid")).toBeNull();
  expect(screen.queryByText("Not an event")).toBeNull();
});

test("maxEvents hides the rest and renderMore gets the date and the hidden count", () => {
  const calls: [string, number][] = [];
  render(
    <MonthView
      month="2026-12"
      label="l"
      maxEvents={2}
      renderMore={(date, hidden) => {
        calls.push([date, hidden]);
        return <a href={`?day=${date}`}>+{hidden} more</a>;
      }}
    >
      <MonthViewEvent date="2026-12-12">A</MonthViewEvent>
      <MonthViewEvent date="2026-12-12">B</MonthViewEvent>
      <MonthViewEvent date="2026-12-12">C</MonthViewEvent>
      <MonthViewEvent date="2026-12-12">D</MonthViewEvent>
      <MonthViewEvent date="2026-12-13">E</MonthViewEvent>
    </MonthView>,
  );

  expect(eventsIn("2026-12-12")).toStrictEqual(["A", "B"]);
  expect(calls).toStrictEqual([["2026-12-12", 2]]);
  expect(cellOf("2026-12-12")?.querySelector("[data-slot=month-view-more]")?.textContent).toBe("+2 more");
});

test("without renderMore all events show", () => {
  render(
    <MonthView month="2026-12" label="l" maxEvents={1}>
      <MonthViewEvent date="2026-12-12">A</MonthViewEvent>
      <MonthViewEvent date="2026-12-12">B</MonthViewEvent>
    </MonthView>,
  );

  expect(eventsIn("2026-12-12")).toStrictEqual(["A", "B"]);
});

test("asChild puts the event classes on the child link", () => {
  render(
    <MonthView month="2026-12" label="l">
      <MonthViewEvent date="2026-12-12" asChild>
        <a href="/r">Retro</a>
      </MonthViewEvent>
    </MonthView>,
  );
  const link = screen.getByRole("link", { name: "Retro" });

  expect(link.getAttribute("href")).toBe("/r");
  expect(link.dataset["slot"]).toBe("month-view-event");
  expect(link.className).toContain("truncate");
});

test.each(["default", "secondary", "outline", "destructive"] as const)("variant %s sets its own classes", (variant) => {
  render(
    <MonthView month="2026-12" label="l">
      <MonthViewEvent date="2026-12-12" variant={variant}>
        V
      </MonthViewEvent>
    </MonthView>,
  );
  const { className } = screen.getByText("V");
  const colours = {
    default: "bg-primary",
    secondary: "bg-secondary",
    outline: "border-border",
    destructive: "bg-destructive",
  };

  expect(className).toContain(colours[variant]);
});

const rowCount = (month: string, weekStartsOn: 0 | 1): number => {
  cleanup();
  render(<MonthView month={month} label="l" weekStartsOn={weekStartsOn} />);
  return document.querySelectorAll("tbody tr").length;
};

test("a month has only the week rows it needs", () => {
  // Feb 2026 starts on a Sunday and has 28 days: 4 rows with weekStartsOn 0, 5 with 1.
  expect(rowCount("2026-02", 0)).toBe(4);
  expect(rowCount("2026-02", 1)).toBe(5);
  // Aug 2026 starts on a Saturday: 6 rows.
  expect(rowCount("2026-08", 0)).toBe(6);
});

test("days of other months are empty cells", () => {
  render(<MonthView month="2026-12" label="l" weekStartsOn={0} />);
  const empty = [...document.querySelectorAll("tbody td")].filter((cell) => cell.textContent === "");

  // Dec 2026 starts on a Tuesday (2 empty before) and ends on a Thursday (2 empty after).
  expect(empty).toHaveLength(4);
});

test("a day without events is marked, so the phone agenda can hide it", () => {
  render(
    <MonthView month="2026-12" label="l">
      <MonthViewEvent date="2026-12-12" href="/e/1">
        Launch
      </MonthViewEvent>
    </MonthView>,
  );

  expect(cellOf("2026-12-12")?.dataset["empty"]).toBeUndefined();
  expect(cellOf("2026-12-13")?.dataset["empty"]).toBe("true");
});

test("an invalid month renders the caption and no rows", () => {
  render(<MonthView month="2026-13" label="Broken" />);

  expect(screen.getByRole("table", { name: "Broken" }).tagName).toBe("TABLE");
  expect(document.querySelectorAll("tr")).toHaveLength(0);
});

test("renders on the server", () => {
  const html = renderToString(
    <MonthView month="2026-12" label="l" locale="en-US">
      <MonthViewEvent date="2026-12-12">Launch</MonthViewEvent>
    </MonthView>,
  );

  expect(html).toContain("Launch");
  expect(html).toContain('dateTime="2026-12-12"');
});
