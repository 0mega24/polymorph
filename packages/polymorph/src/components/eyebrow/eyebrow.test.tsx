// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Eyebrow } from "./eyebrow.tsx";

afterEach(cleanup);

test("renders a paragraph with the eyebrow utility", () => {
  render(<Eyebrow className="mb-2">Release notes</Eyebrow>);
  const el = screen.getByText("Release notes");

  expect(el.tagName).toBe("P");
  expect(el.dataset["slot"]).toBe("eyebrow");
  expect(el.className).toContain("eyebrow");
  expect(el.className).toContain("mb-2");
});

test("asChild styles the child", () => {
  render(
    <Eyebrow asChild>
      <span>Label</span>
    </Eyebrow>,
  );

  expect(screen.getByText("Label").tagName).toBe("SPAN");
  expect(screen.getByText("Label").dataset["slot"]).toBe("eyebrow");
});
