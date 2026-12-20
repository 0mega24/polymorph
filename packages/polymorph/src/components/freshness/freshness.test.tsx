// @vitest-environment happy-dom
import { act, cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { Freshness } from "./freshness.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const NOW = "2026-12-12T09:00:00Z";
const secondsAgo = (s: number) => new Date(Date.parse(NOW) - s * 1000).toISOString();

function root(props: Partial<Parameters<typeof Freshness>[0]> = {}): HTMLElement {
  const { container } = render(<Freshness updatedAt={secondsAgo(4)} now={NOW} locale="en" {...props} />);
  const el = container.querySelector<HTMLElement>('[data-slot="freshness"]');
  if (el === null) {
    throw new Error("no freshness root");
  }
  return el;
}

test.each([
  ["open fresh", { connection: "open", updatedAt: secondsAgo(4) }, "Live", "live"],
  ["open stale", { connection: "open", updatedAt: secondsAgo(180) }, "Stale · 3 minutes ago", "stale"],
  ["polled fresh", { updatedAt: secondsAgo(4) }, "Updated · 4 seconds ago", "updated"],
  ["polled stale", { updatedAt: secondsAgo(180) }, "Stale · 3 minutes ago", "stale"],
  [
    "reconnecting fresh",
    { connection: "reconnecting", updatedAt: secondsAgo(20) },
    "Reconnecting… · 20 seconds ago",
    "reconnecting",
  ],
  [
    "reconnecting stale",
    { connection: "reconnecting", updatedAt: secondsAgo(180) },
    "Reconnecting… · 3 minutes ago",
    "reconnecting",
  ],
] as const)("%s reads its text and state", (...[, props, text, state]) => {
  const el = root(props);

  expect(el.textContent).toBe(text);
  expect(el.dataset["state"]).toBe(state);
});

test("data-stale is set only when stale", () => {
  expect("stale" in root({ updatedAt: secondsAgo(180) }).dataset).toBe(true);

  cleanup();

  expect("stale" in root({ updatedAt: secondsAgo(30) }).dataset).toBe(false);

  cleanup();

  expect("stale" in root({ connection: "reconnecting", updatedAt: secondsAgo(180) }).dataset).toBe(true);
});

test("staleAfter moves the boundary", () => {
  expect(root({ updatedAt: secondsAgo(30), staleAfter: 10 }).dataset["state"]).toBe("stale");
});

test("the status role holds only the word; the separator is hidden", () => {
  const el = root({ updatedAt: secondsAgo(180) });
  const status = screen.getByRole("status");

  expect(status.textContent).toBe("Stale");
  expect(status.dataset["slot"]).toBe("freshness-label");
  expect(el.querySelector('[aria-hidden="true"]')?.textContent).toBe("·");
});

test("live has no separator and no age", () => {
  const el = root({ connection: "open" });

  expect(el.querySelector("time")).toBeNull();
  expect(el.querySelector("[aria-hidden]")).toBeNull();
});

test("stale is signal-coloured, fresh is muted", () => {
  expect(root({ updatedAt: secondsAgo(180) }).className).toContain("text-signal");

  cleanup();

  expect(root().className).toContain("text-muted-foreground");
});

test("custom labels and className", () => {
  const el = root({
    labels: { live: "En vivo", updated: "Actualizado", stale: "Obsoleto", reconnecting: "Reconectando" },
    className: "mine",
  });

  expect(el.textContent).toBe("Actualizado · 4 seconds ago");
  expect(el.className).toContain("mine");
});

test("a timer moves the age on by itself", () => {
  vi.useFakeTimers();
  vi.setSystemTime(Date.parse(NOW));
  const { container } = render(<Freshness updatedAt={NOW} locale="en" />);

  expect(container.textContent).toBe("Updated · now");

  act(() => {
    vi.advanceTimersByTime(1000);
  });

  expect(container.textContent).toBe("Updated · 1 second ago");
});

test("live waits for the stale boundary with one timer, then says Stale", () => {
  vi.useFakeTimers();
  vi.setSystemTime(Date.parse(NOW));
  const { container } = render(<Freshness updatedAt={NOW} connection="open" staleAfter={60} locale="en" />);

  expect(vi.getTimerCount()).toBe(1);

  act(() => {
    vi.advanceTimersByTime(59_000);
  });

  expect(container.textContent).toBe("Live");

  act(() => {
    vi.advanceTimersByTime(1001);
  });

  expect(container.textContent).toBe("Stale · 1 minute ago");
});

test("the timer is cleared on unmount, and a fixed now sets none", () => {
  vi.useFakeTimers();
  const { unmount } = render(<Freshness updatedAt={NOW} locale="en" />);

  expect(vi.getTimerCount()).toBe(1);

  unmount();

  expect(vi.getTimerCount()).toBe(0);

  render(<Freshness updatedAt={NOW} now={NOW} locale="en" />);

  expect(vi.getTimerCount()).toBe(0);
});

test("renders on the server", () => {
  expect(renderToString(<Freshness updatedAt={secondsAgo(4)} now={NOW} locale="en" />)).toContain("Updated");
});
