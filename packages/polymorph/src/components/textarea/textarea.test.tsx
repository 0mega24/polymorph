// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Textarea } from "./textarea.tsx";

afterEach(cleanup);

test("is a multi-line text box that grows with its content", () => {
  render(<Textarea aria-label="Message" defaultValue="Hi" />);
  const textarea = screen.getByRole("textbox", { name: "Message" });
  fireEvent.change(textarea, { target: { value: "Hi\nthere" } });

  expect(textarea).toHaveProperty("value", "Hi\nthere");
  expect(textarea.dataset["slot"]).toBe("textarea");
  expect(textarea.className).toContain("field-sizing-content");
  expect(textarea.className).toContain("min-h-16");
});

test("can be disabled", () => {
  render(<Textarea aria-label="Notes" disabled />);

  expect(screen.getByRole("textbox")).toHaveProperty("disabled", true);
});
