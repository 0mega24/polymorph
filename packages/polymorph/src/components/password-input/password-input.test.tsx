// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { PasswordInput } from "./password-input.tsx";

afterEach(cleanup);

const toggle = (): HTMLElement => screen.getByRole("button", { name: "Show password" });

test("renders a hidden password field named by its label", () => {
  const { container } = render(
    <>
      <label htmlFor="pw">Password</label>
      <PasswordInput id="pw" />
    </>,
  );

  expect(container.querySelector("[data-slot=password-input]")).not.toBeNull();
  expect(screen.getByLabelText("Password").getAttribute("type")).toBe("password");
});

test("the toggle shows and hides the value and keeps its name", () => {
  render(<PasswordInput aria-label="Password" />);
  const input = screen.getByLabelText("Password");

  expect(toggle().getAttribute("aria-pressed")).toBe("false");
  expect(toggle().getAttribute("aria-controls")).toBe(input.id);
  expect(input.id).not.toBe("");

  fireEvent.click(toggle());

  expect(input.getAttribute("type")).toBe("text");
  expect(toggle().getAttribute("aria-pressed")).toBe("true");

  fireEvent.click(toggle());

  expect(input.getAttribute("type")).toBe("password");
});

test("showLabel names the toggle", () => {
  render(<PasswordInput aria-label="Password" showLabel="Passwort anzeigen" />);

  expect(screen.getByRole("button", { name: "Passwort anzeigen" })).toBeDefined();
});

test("spell check and auto-correct stay off even when the app asks for them", () => {
  render(<PasswordInput aria-label="Password" spellCheck autoCapitalize="words" autoCorrect="on" />);
  const input = screen.getByLabelText("Password");

  expect(input.getAttribute("spellcheck")).toBe("false");
  expect(input.getAttribute("autocapitalize")).toBe("off");
  expect(input.getAttribute("autocorrect")).toBe("off");
});

test("a form submit hides the value again", () => {
  render(
    <form data-testid="form">
      <PasswordInput aria-label="Password" />
    </form>,
  );
  const input = screen.getByLabelText("Password");
  fireEvent.click(toggle());

  fireEvent.submit(screen.getByTestId("form"));

  expect(input.getAttribute("type")).toBe("password");
  expect(toggle().getAttribute("aria-pressed")).toBe("false");
});

test("input props reach the input and className reaches the root", () => {
  const { container } = render(
    <PasswordInput aria-label="Password" name="pw" autoComplete="new-password" defaultValue="abc" className="x-root" />,
  );
  const input = screen.getByLabelText<HTMLInputElement>("Password");

  expect(input.name).toBe("pw");
  expect(input.getAttribute("autocomplete")).toBe("new-password");
  expect(input.value).toBe("abc");
  expect(container.querySelector("[data-slot=password-input]")?.className).toContain("x-root");
});

test("a disabled field disables its toggle", () => {
  render(<PasswordInput aria-label="Password" disabled />);

  expect(toggle().hasAttribute("disabled")).toBe(true);
});
