// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Stat } from "./stat.tsx";

afterEach(cleanup);

test("shows value and label, and the trend only when given", () => {
  const { rerender } = render(<Stat value="98%" label="retention" data-testid="stat" />);

  expect(screen.getByText("98%").className).toContain("font-numeral");

  screen.getByText("retention");

  expect(screen.queryByText("+4%")).toBeNull();

  rerender(<Stat value="98%" label="retention" trend="+4%" data-testid="stat" />);

  expect(screen.getByText("+4%").dataset["slot"]).toBe("stat-trend");
  expect(screen.getByTestId("stat").dataset["slot"]).toBe("stat");
});

test("renders extra content under the label", () => {
  render(
    <Stat value="5×" label="releases">
      <i>spark</i>
    </Stat>,
  );

  // Under the label: the next sibling of the label line.
  expect(screen.getByText("spark").previousElementSibling?.contains(screen.getByText("releases"))).toBe(true);
});

test("size picks the figure's size and the label can sit on top", () => {
  const { rerender } = render(<Stat value="68%" label="Complete" data-testid="stat" />);

  expect(screen.getByTestId("stat").dataset["size"]).toBe("md");
  expect(screen.getByText("68%").className).toContain("text-4xl");

  rerender(<Stat value="68%" label="Complete" size="sm" data-testid="stat" />);

  expect(screen.getByText("68%").className).toContain("text-[1.625rem]");

  rerender(<Stat value="68%" label="Complete" size="lg" data-testid="stat" />);

  expect(screen.getByText("68%").className).toContain("clamp(2.875rem,6.4cqi,6rem)");
  expect(screen.getByText("Complete").parentElement?.className).not.toContain("order-first");

  rerender(<Stat value="68%" label="Complete" labelPosition="top" data-testid="stat" />);

  expect(screen.getByText("Complete").parentElement?.className).toContain("order-first");
});
