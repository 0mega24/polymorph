// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Separator } from "./separator.tsx";

afterEach(cleanup);

test("is decorative and horizontal by default", () => {
  render(<Separator data-testid="sep" />);
  const el = screen.getByTestId("sep");

  expect(el.dataset["slot"]).toBe("separator");
  expect(el.dataset["orientation"]).toBe("horizontal");
  expect(el.getAttribute("role")).toBe("none");
  expect(el.className).toContain("bg-border");
  expect(screen.queryByRole("separator")).toBeNull();
});

test("a semantic vertical separator is exposed with its orientation", () => {
  render(<Separator decorative={false} orientation="vertical" className="h-4" />);
  const el = screen.getByRole("separator");

  expect(el.getAttribute("aria-orientation")).toBe("vertical");
  expect(el.dataset["orientation"]).toBe("vertical");
  expect(el.className).toContain("h-4");
});
