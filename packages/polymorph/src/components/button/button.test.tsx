// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Button } from "./button.tsx";

afterEach(cleanup);

test("applies variant classes and lets className win conflicts", () => {
  render(
    <Button variant="outline" className="px-8">
      Save
    </Button>,
  );
  const el = screen.getByRole("button", { name: "Save" });

  expect(el.dataset["slot"]).toBe("button");
  expect(el.className).toContain("border-(color:--pm-outline-border,var(--border))");
  expect(el.className).toContain("px-8");
  expect(el.className).not.toContain("px-4");
});

test("asChild styles the child element instead of rendering a button", () => {
  render(
    <Button asChild>
      <a href="/next">Next</a>
    </Button>,
  );

  expect(screen.getByRole("link", { name: "Next" }).className).toContain("bg-button");
  expect(screen.queryByRole("button")).toBeNull();
});

test("carries its variant so a shape's structural rules can target it", () => {
  render(<Button>Go</Button>);

  expect(screen.getByRole("button").dataset["variant"]).toBe("default");
});

test("destructive variant fills with the destructive colour", () => {
  render(<Button variant="destructive">Delete</Button>);
  const el = screen.getByRole("button", { name: "Delete" });

  expect(el.dataset["variant"]).toBe("destructive");
  expect(el.className).toContain("bg-destructive");
  expect(el.className).toContain("text-destructive-foreground");
});
