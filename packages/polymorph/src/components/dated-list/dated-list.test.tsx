// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { DatedList, DatedRow } from "./dated-list.tsx";

afterEach(cleanup);

test("renders a row as a link with date, title, text and meta slots", () => {
  render(
    <DatedList>
      <DatedRow href="/x" date="Jun 30" title="Small multiples" text="For release health" meta="Essay" />
    </DatedList>,
  );
  const row = screen.getByRole("link");

  expect(row.dataset["slot"]).toBe("dated-row");
  expect(screen.getByText("Jun 30").dataset["slot"]).toBe("dated-row-date");
  expect(screen.getByText("Small multiples").dataset["slot"]).toBe("dated-row-title");
  expect(screen.getByText("Essay").dataset["slot"]).toBe("dated-row-meta");
  expect(screen.getByText("For release health").textContent).toBe("For release health");
  expect(row.parentElement?.dataset["slot"]).toBe("dated-list");
});

test("text and meta are optional", () => {
  render(<DatedRow href="/y" date="2026" title="Bus timetable" />);

  expect(screen.queryByText("Essay")).toBeNull();
  expect(screen.getByRole("link").querySelectorAll("[data-slot=dated-row-meta]")).toHaveLength(0);
});
