// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Heading } from "./heading.tsx";

afterEach(cleanup);

test("renders the level as a heading and the size as a utility", () => {
  render(
    <Heading level={1} size="display" className="mb-2">
      Ship it
    </Heading>,
  );
  const el = screen.getByRole("heading", { level: 1, name: "Ship it" });

  expect(el.dataset["slot"]).toBe("heading");
  expect(el.dataset["size"]).toBe("display");
  expect(el.className).toContain("heading-type");
  expect(el.className).toContain("heading-display");
  expect(el.className).toContain("mb-2");
});

test("defaults to a section-sized h2", () => {
  render(<Heading>Principles</Heading>);
  const el = screen.getByRole("heading", { level: 2 });

  expect(el.dataset["size"]).toBe("section");
  expect(el.className).toContain("heading-section");
});

test.each(["title", "item"] as const)("size %s", (size) => {
  render(
    <Heading level={3} size={size}>
      Text
    </Heading>,
  );

  expect(screen.getByRole("heading", { level: 3 }).className).toContain(`heading-${size}`);
});

test("asChild styles the child", () => {
  render(
    <Heading asChild size="item">
      <a href="/x">Linked</a>
    </Heading>,
  );

  expect(screen.getByRole("link").className).toContain("heading-item");
});
