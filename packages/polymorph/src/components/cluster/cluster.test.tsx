// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Cluster } from "./cluster.tsx";

afterEach(cleanup);

test("wraps an inline row, centred on the cross axis by default", () => {
  render(<Cluster data-testid="cluster" />);
  const el = screen.getByTestId("cluster");

  expect(el.dataset["slot"]).toBe("cluster");
  expect(el.className).toContain("flex-wrap");
  expect(el.className).toContain("items-center");
  expect(el.className).toContain("gap-2");
});

test("justify, align and gap map to their classes", () => {
  render(<Cluster data-testid="cluster" justify="between" align="baseline" gap="lg" />);
  const el = screen.getByTestId("cluster");

  expect(el.className).toContain("justify-between");
  expect(el.className).toContain("items-baseline");
  expect(el.className).toContain("gap-6");
  expect(el.className).not.toContain("items-center");
});

test("asChild styles the child element", () => {
  render(
    <Cluster asChild>
      <ul aria-label="Tags">
        <li>One</li>
      </ul>
    </Cluster>,
  );

  expect(screen.getByRole("list", { name: "Tags" }).dataset["slot"]).toBe("cluster");
});
