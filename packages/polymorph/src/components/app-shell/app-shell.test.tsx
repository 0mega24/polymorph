// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { AppShell, AppShellAside, AppShellHeader, AppShellMain, AppShellNav, AppShellNavItem } from "./app-shell.tsx";

afterEach(cleanup);

test("renders landmarks and marks the active item", () => {
  render(
    <AppShell>
      <AppShellHeader>Title</AppShellHeader>
      <AppShellNav label="Primary">
        <AppShellNavItem href="/" icon="H" active>
          Home
        </AppShellNavItem>
        <AppShellNavItem href="/inbox" icon="I">
          Inbox
        </AppShellNavItem>
      </AppShellNav>
      <AppShellMain>Content</AppShellMain>
      <AppShellAside>Details</AppShellAside>
    </AppShell>,
  );

  screen.getByRole("navigation", { name: "Primary" });

  expect(screen.getByRole("main").textContent).toBe("Content");
  expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("link", { name: "Inbox" }).getAttribute("aria-current")).toBeNull();
  expect(screen.getByRole("complementary").dataset["slot"]).toBe("app-shell-aside");
});

test("nav items can render a router link via asChild, keeping the icon", () => {
  render(
    <AppShellNav>
      <AppShellNavItem asChild icon={<svg data-testid="icon" />}>
        <a href="/settings">Settings</a>
      </AppShellNavItem>
    </AppShellNav>,
  );
  const link = screen.getByRole("link", { name: "Settings" });

  expect(link.dataset["slot"]).toBe("app-shell-nav-item");
  expect(link.contains(screen.getByTestId("icon"))).toBe(true);

  screen.getByRole("navigation", { name: "Main" });
});
