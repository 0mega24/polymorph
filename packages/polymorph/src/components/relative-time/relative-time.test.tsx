// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { RelativeTime } from "./relative-time.tsx";

afterEach(cleanup);

const NOW = "2026-12-12T09:00:00Z";

function text(date: string, locale = "en"): string {
  const { container } = render(<RelativeTime date={date} now={NOW} locale={locale} />);
  return container.textContent;
}

test("renders a time element with slot, dateTime and an absolute title", () => {
  render(<RelativeTime date="2026-12-12T08:57:00Z" now={NOW} locale="en" />);
  const time = screen.getByText("3 minutes ago");

  expect(time.tagName).toBe("TIME");
  expect(time.dataset["slot"]).toBe("relative-time");
  expect(time.getAttribute("datetime")).toBe("2026-12-12T08:57:00Z");
  expect(time.title.length).toBeGreaterThan(0);
});

test("a title prop from the app wins", () => {
  render(<RelativeTime date="2026-12-12T08:57:00Z" now={NOW} locale="en" title="Mine" />);

  expect(screen.getByText("3 minutes ago").getAttribute("title")).toBe("Mine");
});

test("counts past and future", () => {
  expect(text("2026-12-12T07:00:00Z")).toBe("2 hours ago");

  cleanup();

  expect(text("2026-12-12T11:00:00Z")).toBe("in 2 hours");
});

test("uses numeric auto for now and yesterday", () => {
  expect(text(NOW)).toBe("now");

  cleanup();

  expect(text("2026-12-11T09:00:00Z")).toBe("yesterday");
});

test.each([
  ["2026-12-12T08:59:30Z", "30 seconds ago"],
  ["2026-12-12T08:55:00Z", "5 minutes ago"],
  ["2026-12-12T04:00:00Z", "5 hours ago"],
  ["2026-12-09T09:00:00Z", "3 days ago"],
  ["2026-11-21T09:00:00Z", "3 weeks ago"],
  ["2026-09-12T09:00:00Z", "3 months ago"],
  ["2023-12-12T09:00:00Z", "3 years ago"],
])("%s reads %s", (date, expected) => {
  expect(text(date)).toBe(expected);
});

test("another locale gives other text", () => {
  expect(text("2026-12-12T09:03:00Z", "de")).toBe("in 3 Minuten");
});

test("an invalid date does not throw and shows the input without a title", () => {
  render(<RelativeTime date="soon" now={NOW} locale="en" />);
  const time = screen.getByText("soon");

  expect(time.hasAttribute("title")).toBe(false);
});

test("renders on the server", () => {
  expect(renderToString(<RelativeTime date="2026-12-12T08:57:00Z" now={NOW} locale="en" />)).toContain("3 minutes ago");
});
