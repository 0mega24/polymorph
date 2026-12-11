// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Switcher } from "./switcher.tsx";

afterEach(cleanup);

test("switches children between a row and a column at the threshold", () => {
  render(<Switcher data-testid="switcher" />);
  const el = screen.getByTestId("switcher");

  expect(el.dataset["slot"]).toBe("switcher");
  expect(el.className).toContain("*:basis-[calc((var(--switcher-threshold)_-_100%)_*_999)]");
  expect(el.className).toContain("[--switcher-threshold:var(--container-medium)]");
});

test("threshold follows the size classes", () => {
  render(<Switcher data-testid="switcher" threshold="large" gap="xs" />);
  const el = screen.getByTestId("switcher");

  expect(el.className).toContain("[--switcher-threshold:var(--container-large)]");
  expect(el.className).not.toContain("--container-medium");
  expect(el.className).toContain("gap-1");
});

test("asChild styles the child element", () => {
  render(
    <Switcher asChild>
      <section aria-label="Plans" />
    </Switcher>,
  );

  expect(screen.getByRole("region", { name: "Plans" }).dataset["slot"]).toBe("switcher");
});
