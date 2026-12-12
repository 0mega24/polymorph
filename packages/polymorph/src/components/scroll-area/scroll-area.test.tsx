// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { ScrollArea } from "./scroll-area.tsx";

afterEach(cleanup);

test("is a focusable named region with a slot", () => {
  render(<ScrollArea aria-label="Activity">Content</ScrollArea>);
  const area = screen.getByRole("region", { name: "Activity" });

  expect(area.dataset["slot"]).toBe("scroll-area");
  expect(area.getAttribute("tabindex")).toBe("0");
  expect(area.dataset["orientation"]).toBe("vertical");
});

test.each([
  ["vertical", "overflow-y-auto", "overflow-x-hidden"],
  ["horizontal", "overflow-x-auto", "overflow-y-hidden"],
  ["both", "overflow-auto", "overscroll-contain"],
] as const)("%s orientation sets its overflow classes", (orientation, first, second) => {
  render(
    <ScrollArea aria-label="Area" orientation={orientation}>
      Content
    </ScrollArea>,
  );
  const area = screen.getByRole("region");

  expect(area.dataset["orientation"]).toBe(orientation);
  expect(area.className).toContain(first);
  expect(area.className).toContain(second);
});

test("props override role and tabIndex, and className merges", () => {
  render(
    <ScrollArea aria-label="Area" role="log" tabIndex={-1} className="h-64">
      Content
    </ScrollArea>,
  );
  const area = screen.getByRole("log");

  expect(area.getAttribute("tabindex")).toBe("-1");
  expect(area.className).toContain("h-64");
});

test("renders on the server", () => {
  expect(renderToString(<ScrollArea aria-label="Area">Content</ScrollArea>)).toContain('data-slot="scroll-area"');
});
