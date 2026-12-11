// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Container } from "./container.tsx";

afterEach(cleanup);

test("is a centred column that reads the preset wrap width", () => {
  render(<Container className="py-4">Content</Container>);
  const el = screen.getByText("Content");

  expect(el.dataset["slot"]).toBe("container");
  expect(el.className).toContain("max-w-(--pm-wrap-width,75rem)");
  expect(el.className).toContain("mx-auto");
  expect(el.className).toContain("py-4");
});
