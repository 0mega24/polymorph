// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { Input } from "./input.tsx";

afterEach(cleanup);

test("is a text box that reports changes", () => {
  const onChange = vi.fn<(value: string) => void>();
  render(
    <Input
      aria-label="Name"
      onChange={(event) => {
        onChange(event.target.value);
      }}
    />,
  );
  const input = screen.getByRole("textbox", { name: "Name" });
  fireEvent.change(input, { target: { value: "Ada" } });

  expect(onChange).toHaveBeenCalledWith("Ada");
  expect(input.dataset["slot"]).toBe("input");
});

test("uses 16px text and a 44px height on touch, denser with a mouse", () => {
  render(<Input aria-label="Name" />);
  const { className } = screen.getByRole("textbox");

  expect(className).toContain("text-base");
  expect(className).toContain("pointer-fine:text-sm");
  expect(className).toContain("pointer-coarse:h-11");
});

test("styles the invalid state from aria-invalid and lets className win", () => {
  render(<Input aria-label="Email" aria-invalid type="email" className="h-12" />);
  const input = screen.getByRole("textbox");

  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.className).toContain("aria-invalid:border-destructive");
  expect(input.className).toContain("h-12");
  expect(input.className).not.toContain(" h-9");
});
