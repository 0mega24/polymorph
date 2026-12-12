// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { StatusBar, StatusBarChip, StatusBarHints, StatusBarTab, StatusBarTabs } from "./status-bar.tsx";

afterEach(cleanup);

function Bar() {
  return (
    <StatusBar>
      <StatusBarChip>lidy</StatusBarChip>
      <StatusBarTabs aria-label="Sections">
        <StatusBarTab href="/" current>
          home
        </StatusBarTab>
        <StatusBarTab href="/work">work</StatusBarTab>
      </StatusBarTabs>
      <StatusBarHints>? help</StatusBarHints>
    </StatusBar>
  );
}

test("the nav has its label and the parts have slots", () => {
  render(<Bar />);

  expect(screen.getByRole("navigation", { name: "Sections" }).dataset["slot"]).toBe("status-bar-tabs");
  expect(screen.getByText("lidy").dataset["slot"]).toBe("status-bar-chip");
  expect(screen.getByText("? help").dataset["slot"]).toBe("status-bar-hints");
});

test("only the current tab has aria-current", () => {
  render(<Bar />);

  expect(screen.getByRole("link", { name: "home" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: "work" }).getAttribute("aria-current")).toBeNull();
});

test("asChild renders on a router-link child", () => {
  render(
    <StatusBarTab asChild current>
      <a href="/x" data-router="1">
        x
      </a>
    </StatusBarTab>,
  );
  const link = screen.getByRole("link", { name: "x" });

  expect(link.dataset["router"]).toBe("1");
  expect(link.dataset["slot"]).toBe("status-bar-tab");
  expect(link.getAttribute("aria-current")).toBe("page");
});

test("a tab is 44px tall on touch", () => {
  render(<StatusBarTab href="/">home</StatusBarTab>);
  const { className } = screen.getByRole("link", { name: "home" });

  expect(className).toContain("pointer-coarse:min-h-11");
  expect(className).toContain("inline-flex items-center");
});

test("renders on the server", () => {
  expect(renderToString(<Bar />)).toContain('data-slot="status-bar-tab"');
});

test("the nav name is required by the type", () => {
  // @ts-expect-error a nav without a name is a type error
  render(<StatusBarTabs />);

  expect(screen.getByRole("navigation").dataset["slot"]).toBe("status-bar-tabs");
});
