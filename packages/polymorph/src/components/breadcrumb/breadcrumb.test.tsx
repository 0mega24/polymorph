// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb.tsx";

afterEach(cleanup);

test("renders the trail with the current page marked", () => {
  render(
    <Breadcrumb aria-label="Trail">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis label="More" />
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>Docs</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>,
  );

  expect(screen.getByRole("navigation", { name: "Trail" }).dataset["slot"]).toBe("breadcrumb");
  expect(screen.getByRole("link", { name: "Home" }).dataset["slot"]).toBe("breadcrumb-link");
  expect(screen.getByText("Docs").getAttribute("aria-current")).toBe("page");
  expect(screen.getByText("More").textContent).toBe("More");
  expect(document.querySelectorAll("[data-slot=breadcrumb-separator]")).toHaveLength(2);
});

test("asChild styles a custom link", () => {
  render(
    <BreadcrumbLink asChild>
      <button type="button">Go</button>
    </BreadcrumbLink>,
  );

  expect(screen.getByRole("button", { name: "Go" }).dataset["slot"]).toBe("breadcrumb-link");
});
