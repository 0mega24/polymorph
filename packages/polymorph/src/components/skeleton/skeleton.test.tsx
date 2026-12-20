// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { Skeleton } from "./skeleton.tsx";

afterEach(cleanup);

test("pulses (theme.css stops it for reduced motion) and merges className", () => {
  render(<Skeleton data-testid="skeleton" className="h-4 w-48 rounded-full" />);
  const el = screen.getByTestId("skeleton");

  expect(el.dataset["slot"]).toBe("skeleton");
  expect(el.className).toContain("animate-pulse");
  expect(el.className).toContain("rounded-full");
  expect(el.className).not.toContain("rounded-md");
});

test("loading is the default and sets data-variant", () => {
  render(<Skeleton data-testid="skeleton" />);

  expect(screen.getByTestId("skeleton").dataset["variant"]).toBe("loading");
});

test("stale shows its children dimmed, with no pulse and no fill", () => {
  render(
    <Skeleton variant="stale" data-testid="skeleton">
      42
    </Skeleton>,
  );
  const el = screen.getByTestId("skeleton");

  expect(el.textContent).toBe("42");
  expect(el.dataset["variant"]).toBe("stale");
  expect(el.className).toContain("text-muted-foreground");
  expect(el.className).not.toContain("animate-pulse");
  expect(el.className).not.toContain("bg-accent");
});

test("stale renders on the server", () => {
  const html = renderToString(<Skeleton variant="stale">42</Skeleton>);

  expect(html).toContain("42");
  expect(html).toContain('data-variant="stale"');
});
