// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Price } from "./price.tsx";

afterEach(cleanup);

test("shows the amount in the numeral font, with an optional note", () => {
  const { rerender } = render(<Price amount="$24" data-testid="price" />);

  expect(screen.getByText("$24").className).toContain("font-numeral");
  expect(screen.queryByText("per month")).toBeNull();

  rerender(<Price amount="$24" note="per month" data-testid="price" />);

  expect(screen.getByText("per month").dataset["slot"]).toBe("price-note");
  expect(screen.getByTestId("price").dataset["slot"]).toBe("price");
});
