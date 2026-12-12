// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { DescriptionDetails, DescriptionList, DescriptionTerm } from "./description-list.tsx";
import type { DescriptionListProps } from "./description-list.tsx";

afterEach(cleanup);

function Example({ orientation }: Pick<DescriptionListProps, "orientation">) {
  return (
    <DescriptionList data-testid="list" {...(orientation === undefined ? {} : { orientation })}>
      <DescriptionTerm>Plan</DescriptionTerm>
      <DescriptionDetails>Pro</DescriptionDetails>
    </DescriptionList>
  );
}

test("renders dl, dt and dd with a slot each", () => {
  render(<Example />);

  expect(screen.getByTestId("list").tagName).toBe("DL");
  expect(screen.getByTestId("list").dataset["slot"]).toBe("description-list");
  expect(screen.getByText("Plan").tagName).toBe("DT");
  expect(screen.getByText("Plan").dataset["slot"]).toBe("description-term");
  expect(screen.getByText("Pro").tagName).toBe("DD");
  expect(screen.getByText("Pro").dataset["slot"]).toBe("description-details");
});

test("horizontal is the default and has two columns", () => {
  render(<Example />);
  const list = screen.getByTestId("list");

  expect(list.dataset["orientation"]).toBe("horizontal");
  expect(list.className).toContain("grid-cols-[");
});

test("vertical has one column", () => {
  render(<Example orientation="vertical" />);
  const list = screen.getByTestId("list");

  expect(list.dataset["orientation"]).toBe("vertical");
  expect(list.className).toContain("grid-cols-1");
});

test("className merges and wins conflicts", () => {
  render(<DescriptionList data-testid="list" className="gap-y-8" />);
  const list = screen.getByTestId("list");

  expect(list.className).toContain("gap-y-8");
  expect(list.className).not.toContain("gap-y-2");
});

test("renders on the server", () => {
  expect(renderToString(<Example />)).toContain('data-slot="description-details"');
});
