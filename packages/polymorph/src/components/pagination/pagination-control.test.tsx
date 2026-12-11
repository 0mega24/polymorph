// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { PaginationControl } from "./pagination-control.tsx";

afterEach(cleanup);

const labels = { previous: "Previous", next: "Next", more: "More pages" };

test("without page it keeps its own state from defaultPage", () => {
  render(<PaginationControl aria-label="Pages" count={10} defaultPage={5} labels={labels} />);

  expect(screen.getByRole("button", { name: "5" }).getAttribute("aria-current")).toBe("page");

  fireEvent.click(screen.getByRole("button", { name: "Next" }));

  expect(screen.getByRole("button", { name: "6" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByRole("button", { name: "5" }).hasAttribute("aria-current")).toBe(false);
});

test("with page it is controlled and reports the chosen page", () => {
  const onPageChange = vi.fn<(page: number) => void>();
  render(<PaginationControl count={10} page={1} onPageChange={onPageChange} labels={labels} />);

  fireEvent.click(screen.getByRole("button", { name: "2" }));

  expect(onPageChange).toHaveBeenCalledWith(2);
  expect(screen.getByRole("button", { name: "1" }).getAttribute("aria-current")).toBe("page");
});

test("previous is disabled on the first page and next on the last", () => {
  const { rerender } = render(<PaginationControl count={3} page={1} labels={labels} />);

  expect(screen.getByRole("button", { name: "Previous" }).hasAttribute("disabled")).toBe(true);
  expect(screen.getByRole("button", { name: "Next" }).hasAttribute("disabled")).toBe(false);
  expect(screen.getByRole("button", { name: "Next" }).querySelector("svg")).not.toBeNull();

  rerender(<PaginationControl count={3} page={3} labels={labels} />);

  expect(screen.getByRole("button", { name: "Next" }).hasAttribute("disabled")).toBe(true);
});

test("starts on page 1 and shows an ellipsis for a long gap", () => {
  render(<PaginationControl count={20} labels={labels} />);

  expect(screen.getByRole("button", { name: "1" }).getAttribute("aria-current")).toBe("page");
  expect(screen.getByText("More pages")).not.toBeNull();
  expect(screen.getByRole("button", { name: "20" })).not.toBeNull();
});
