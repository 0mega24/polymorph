// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SiteFooter } from "./site-footer.tsx";

afterEach(cleanup);

test("is a footer landmark with a top rule", () => {
  render(<SiteFooter>© Atlas</SiteFooter>);
  const el = screen.getByRole("contentinfo");

  expect(el.dataset["slot"]).toBe("site-footer");
  expect(el.className).toContain("border-t");
});
