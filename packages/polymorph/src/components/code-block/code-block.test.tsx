// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { CodeBlock } from "./code-block.tsx";

afterEach(cleanup);

test("wraps the code in a focusable scroll container", () => {
  render(<CodeBlock data-testid="pre">pnpm add polymorph</CodeBlock>);
  const pre = screen.getByTestId("pre");

  expect(pre.dataset["slot"]).toBe("code-block");
  expect(pre.tabIndex).toBe(0);
  expect(pre.querySelector("code")?.textContent).toBe("pnpm add polymorph");
  expect(pre.className).toContain("overflow-x-auto");
});
