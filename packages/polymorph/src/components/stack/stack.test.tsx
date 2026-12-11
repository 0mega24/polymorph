// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Stack } from "./stack.tsx";

afterEach(cleanup);

test("stacks children with the default gap and lets className win conflicts", () => {
  render(
    <Stack data-testid="stack" className="gap-10">
      <p>One</p>
      <p>Two</p>
    </Stack>,
  );
  const el = screen.getByTestId("stack");

  expect(el.dataset["slot"]).toBe("stack");
  expect(el.className).toContain("flex-col");
  expect(el.className).toContain("gap-10");
  expect(el.className).not.toContain("gap-4");
});

test("gap picks from the spacing scale", () => {
  render(<Stack data-testid="stack" gap="xl" />);

  expect(screen.getByTestId("stack").className).toContain("gap-8");
});

test("asChild puts the stack styling on the child element", () => {
  render(
    <Stack asChild gap="sm">
      <ul aria-label="Items">
        <li>One</li>
      </ul>
    </Stack>,
  );
  const list = screen.getByRole("list", { name: "Items" });

  expect(list.dataset["slot"]).toBe("stack");
  expect(list.className).toContain("gap-2");
});
