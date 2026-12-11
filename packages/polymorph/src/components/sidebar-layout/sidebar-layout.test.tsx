// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SidebarLayout } from "./sidebar-layout.tsx";

afterEach(cleanup);

test("the first child is the sidebar by default", () => {
  render(
    <SidebarLayout data-testid="layout">
      <nav>Nav</nav>
      <main>Main</main>
    </SidebarLayout>,
  );
  const el = screen.getByTestId("layout");

  expect(el.dataset["slot"]).toBe("sidebar-layout");
  expect(el.className).toContain("*:first:basis-(--sidebar-layout-width)");
  expect(el.className).toContain("*:last:min-w-(--sidebar-layout-content-min)");
  expect(el.className).toContain("[--sidebar-layout-width:16rem]");
});

test('side="end" makes the last child the sidebar', () => {
  render(<SidebarLayout data-testid="layout" side="end" width="lg" />);
  const el = screen.getByTestId("layout");

  expect(el.className).toContain("*:last:basis-(--sidebar-layout-width)");
  expect(el.className).toContain("*:first:grow-999");
  expect(el.className).toContain("[--sidebar-layout-width:20rem]");
});

test("asChild styles the child element", () => {
  render(
    <SidebarLayout asChild>
      <section aria-label="Settings" />
    </SidebarLayout>,
  );

  expect(screen.getByRole("region", { name: "Settings" }).dataset["slot"]).toBe("sidebar-layout");
});
