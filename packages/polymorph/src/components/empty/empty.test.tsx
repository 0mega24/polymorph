// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./empty.tsx";

afterEach(cleanup);

test("renders every part with its data-slot and media variant", () => {
  const { container } = render(
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">i</EmptyMedia>
        <EmptyTitle>No projects</EmptyTitle>
        <EmptyDescription>Create one to get started.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <button type="button">Create</button>
      </EmptyContent>
    </Empty>,
  );
  const slots = [...container.querySelectorAll<HTMLElement>("[data-slot]")].map((el) => el.dataset["slot"]);

  expect(slots).toStrictEqual([
    "empty",
    "empty-header",
    "empty-media",
    "empty-title",
    "empty-description",
    "empty-content",
  ]);
  expect(screen.getByText("i").dataset["variant"]).toBe("icon");
  expect(screen.getByText("i").className).toContain("bg-muted");
  expect(container.firstElementChild?.className).toContain("border");
});

test("media defaults to the plain variant", () => {
  render(<EmptyMedia>m</EmptyMedia>);

  expect(screen.getByText("m").dataset["variant"]).toBe("default");
});
