// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { SiteHeaderSheetMenu } from "./site-header-sheet.tsx";
import { SiteHeader } from "./site-header.tsx";

afterEach(cleanup);

test("shows brand, nav and actions; the menu button shows the one nav as a popover", () => {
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

  const nav = screen.getByRole("navigation", { hidden: true });

  expect(nav.getAttribute("popover")).toBe("auto");
  expect(screen.getByRole("button", { name: "Menu" }).getAttribute("popovertarget")).toBe(nav.id);
  expect(screen.getAllByRole("link", { name: "Docs", hidden: true })).toHaveLength(1);
});

test("renders on the server with no client code", () => {
  const html = renderToString(<SiteHeader brand="Atlas" menuLabel="Menu" nav={<a href="/docs">Docs</a>} />);

  expect(html.match(/<nav/gu)).toHaveLength(1);
  expect(html).toMatch(/popovertarget="[^"]+"/iu);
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

test("`menu` replaces the built-in menu: the opt-in sheet menu opens a dialog with the links", () => {
  render(
    <SiteHeader
      brand="Atlas"
      menuLabel="Menu"
      nav={<a href="/docs">Docs</a>}
      menu={
        <SiteHeaderSheetMenu label="Menu">
          <a href="/docs">Docs</a>
        </SiteHeaderSheetMenu>
      }
    />,
  );

  expect(screen.getByRole("banner").querySelector("[popover]")).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "Menu" }));

  // The open sheet hides the page behind it, so only the menu's copy of the link is exposed.
  within(screen.getByRole("dialog")).getByRole("link", { name: "Docs" });
});
