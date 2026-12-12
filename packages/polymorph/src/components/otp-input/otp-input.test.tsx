// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test } from "vitest";

import { OtpInput } from "./otp-input.tsx";

afterEach(cleanup);

test("is one native input that SMS autofill and number pads understand", () => {
  render(<OtpInput aria-label="Code" />);
  const input = screen.getByRole("textbox", { name: "Code" });

  expect(input.dataset["slot"]).toBe("otp-input");
  expect(input.getAttribute("autocomplete")).toBe("one-time-code");
  expect(input.getAttribute("inputmode")).toBe("numeric");
  expect(input.getAttribute("maxlength")).toBe("6");
  expect(input.getAttribute("minlength")).toBe("6");
  expect(input.getAttribute("pattern")).toBe("[0-9]{6}");
  expect(input.getAttribute("dir")).toBe("ltr");
  expect(input.getAttribute("spellcheck")).toBe("false");
});

test("length and text mode change the limits, the pattern and the CSS variable", () => {
  render(<OtpInput aria-label="Code" length={4} inputMode="text" />);
  const input = screen.getByRole("textbox");

  expect(input.getAttribute("maxlength")).toBe("4");
  expect(input.getAttribute("pattern")).toBe("[0-9A-Za-z]{4}");
  expect(input.style.getPropertyValue("--otp-length")).toBe("4");
});

test("app pattern, name, label and style reach the input", () => {
  render(
    <>
      <label htmlFor="c">Code</label>
      <OtpInput id="c" name="code" pattern="[A-Z]{6}" style={{ color: "red" }} />
    </>,
  );
  const input = screen.getByLabelText("Code");

  expect(input.getAttribute("name")).toBe("code");
  expect(input.getAttribute("pattern")).toBe("[A-Z]{6}");
  expect(input.style.color).toBe("red");
  expect(input.style.getPropertyValue("--otp-length")).toBe("6");
});

test("renders on the server", () => {
  const html = renderToString(<OtpInput aria-label="Code" />);

  expect(html).toContain('autoComplete="one-time-code"');
});
