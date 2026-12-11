// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SiteHeader } from "./site-header.tsx";

afterEach(cleanup);

test("shows brand, nav and actions; the menu button opens a sheet with the links", () => {
  render(
    <SiteHeader
      brand="Atlas"
      menuLabel="Menu"
      nav={<a href="/docs">Docs</a>}
      actions={<button type="button">Sign in</button>}
    />,
  );

  expect(screen.getByRole("banner").dataset["slot"]).toBe("site-header");

  screen.getByText("Atlas");
  screen.getByRole("button", { name: "Sign in" });

  fireEvent.click(screen.getByRole("button", { name: "Menu" }));

  // The open sheet hides the page behind it, so only the menu's copy of the link is exposed.
  within(screen.getByRole("dialog")).getByRole("link", { name: "Docs" });
});

test("without nav there is no menu button", () => {
  render(<SiteHeader brand="Atlas" menuLabel="Menu" />);

  expect(screen.queryByRole("button", { name: "Menu" })).toBeNull();
});

test("the nav collapses by the header's own width, not the viewport", () => {
  render(<SiteHeader brand="Atlas" menuLabel="Menu" nav={<a href="/docs">Docs</a>} />);

  expect(screen.getByRole("banner").className).toContain("@container/header");
  expect(screen.getByRole("banner").innerHTML).toContain("@expanded/header:flex");
  expect(screen.getByRole("banner").innerHTML).not.toContain("expanded:flex hidden");
  expect(screen.getByRole("button", { name: "Menu" }).className).toContain("@expanded/header:hidden");
});

test("the brand uses the heading type and `contained` limits the bar to the wrap width", () => {
  render(<SiteHeader brand="Atlas" menuLabel="Menu" contained />);

  expect(screen.getByText("Atlas").className).toContain("heading-type");
  expect(screen.getByText("Atlas").parentElement?.className).toContain("max-w-(--pm-wrap-width,75rem)");
});
