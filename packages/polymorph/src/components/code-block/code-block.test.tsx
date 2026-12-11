// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { CodeBlock } from "./code-block.tsx";

afterEach(cleanup);

test("wraps the code in a focusable scroll container", () => {
  render(
    <CodeBlock data-testid="pre" aria-label="Install">
      pnpm add polymorph
    </CodeBlock>,
  );
  const pre = screen.getByTestId("pre");

  expect(pre.dataset["slot"]).toBe("code-block");
  expect(pre.tabIndex).toBe(0);
  expect(pre.querySelector("code")?.textContent).toBe("pnpm add polymorph");
  expect(pre.className).toContain("overflow-x-auto");
});

test("the scroll container is a region with the given name", () => {
  render(<CodeBlock aria-label="Install">pnpm add polymorph</CodeBlock>);

  expect(screen.getByRole("region", { name: "Install" }).dataset["slot"]).toBe("code-block");
});
