// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Cover, CoverCenter } from "./cover.tsx";

afterEach(cleanup);

test("fills the small viewport height and centres the marked element", () => {
  render(
    <Cover data-testid="cover" gap="lg">
      <header>Top</header>
      <CoverCenter asChild>
        <h1>Title</h1>
      </CoverCenter>
      <footer>Bottom</footer>
    </Cover>,
  );
  const cover = screen.getByTestId("cover");

  expect(cover.dataset["slot"]).toBe("cover");
  expect(cover.className).toContain("min-h-svh");
  expect(cover.className).toContain("gap-6");

  const heading = screen.getByRole("heading", { name: "Title" });

  expect(heading.dataset["slot"]).toBe("cover-center");
  expect(heading.className).toContain("my-auto");
});

test("the centred element defaults to a div and merges className", () => {
  render(
    <Cover asChild>
      <section aria-label="Hero">
        <CoverCenter className="text-center">Hello</CoverCenter>
      </section>
    </Cover>,
  );

  expect(screen.getByRole("region", { name: "Hero" }).dataset["slot"]).toBe("cover");

  const center = screen.getByText("Hello");

  expect(center.tagName).toBe("DIV");
  expect(center.className).toBe("my-auto text-center");
});
