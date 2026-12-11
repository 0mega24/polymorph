// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./pagination.tsx";

afterEach(cleanup);

function Example() {
  return (
    <Pagination aria-label="Pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious aria-disabled="true">Previous</PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=1" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=2">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis label="More pages" />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="?page=2">Next</PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

test("is a named navigation landmark with a list of links", () => {
  render(<Example />);

  expect(screen.getByRole("navigation", { name: "Pages" }).dataset["slot"]).toBe("pagination");
  expect(screen.getByRole("list").dataset["slot"]).toBe("pagination-content");
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
});

test("the active link carries aria-current=page and the outline look", () => {
  render(<Example />);
  const current = screen.getByRole("link", { name: "1" });

  expect(current.getAttribute("aria-current")).toBe("page");
  expect(current.dataset["active"]).toBe("true");
  expect(current.className).toContain("border-(color:--pm-outline-border,var(--border))");
  expect(screen.getByRole("link", { name: "2" }).hasAttribute("aria-current")).toBe(false);
});

test("previous and next keep their text and an icon that flips in RTL", () => {
  render(<Example />);
  const next = screen.getByRole("link", { name: "Next" });

  expect(next.dataset["slot"]).toBe("pagination-next");
  expect(next.getAttribute("href")).toBe("?page=2");
  expect(next.querySelector("svg")?.getAttribute("class")).toContain("rtl:rotate-180");
  expect(screen.getByText("Previous").closest("a")?.dataset["slot"]).toBe("pagination-previous");
});

test("the ellipsis is hidden from the accessibility tree but names the gap for screen readers", () => {
  render(<Example />);
  const ellipsis = screen.getByText("More pages").closest("[data-slot]");

  expect(ellipsis?.closest("[data-slot=pagination-ellipsis]")).toBe(ellipsis);
  expect(ellipsis?.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
});

test("asChild renders the router link as the page link", () => {
  render(
    <PaginationLink asChild isActive>
      <a href="/p/3">3</a>
    </PaginationLink>,
  );

  expect(screen.getByRole("link", { name: "3" }).getAttribute("aria-current")).toBe("page");
});
