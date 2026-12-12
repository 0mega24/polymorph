// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Tag } from "./tag.tsx";

afterEach(cleanup);

test("renders a span chip with the default Badge look and no button", () => {
  render(<Tag>design</Tag>);
  const el = screen.getByText("design").closest("[data-slot=tag]");

  expect(el?.tagName).toBe("SPAN");
  expect(el?.className).toContain("bg-primary");
  expect(screen.queryByRole("button")).toBeNull();
});

test.each([
  ["secondary", "bg-secondary"],
  ["destructive", "bg-destructive"],
  ["outline", "border-border"],
] as const)("variant %s uses theme tokens", (variant, token) => {
  render(<Tag variant={variant}>design</Tag>);

  expect(screen.getByText("design").closest("[data-slot=tag]")?.className).toContain(token);
});

test("the remove button is named by removeLabel and calls onRemove on click", () => {
  const onRemove = vi.fn<() => void>();
  render(
    <Tag onRemove={onRemove} removeLabel="Remove design">
      design
    </Tag>,
  );
  const button = screen.getByRole("button", { name: "Remove design" });

  expect(button.getAttribute("type")).toBe("button");
  expect(button.dataset["slot"]).toBe("tag-remove");
  expect(button.className).toContain("hit-area");

  fireEvent.click(button);

  expect(onRemove).toHaveBeenCalledWith();
});

test("a removable tag does not clip the tap area, and long text truncates", () => {
  render(
    <Tag onRemove={vi.fn<() => void>()} removeLabel="Remove">
      long text
    </Tag>,
  );

  expect(screen.getByText("long text").className).toContain("truncate");
  expect(screen.getByText("long text").closest("[data-slot=tag]")?.className).toContain("overflow-visible");
  expect(screen.getByRole("button").className).toContain("shrink-0");
});

test("rejects a remove handler without a label at compile time", () => {
  // @ts-expect-error removeLabel is required with onRemove
  render(<Tag onRemove={vi.fn<() => void>()}>x</Tag>);

  expect(screen.queryByRole("button", { name: "" })).not.toBeNull();
});
