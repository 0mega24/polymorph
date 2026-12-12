// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { ColorInput } from "./color-input.tsx";

afterEach(cleanup);

const noop = (): void => {
  // The value is not under test.
};

const picker = (): HTMLInputElement => screen.getByLabelText<HTMLInputElement>("Pick accent colour");
const text = (): HTMLInputElement => screen.getByRole<HTMLInputElement>("textbox", { name: "Accent" });

function Harness({ spy }: { spy?: (value: string) => void }): ReactElement {
  const [value, setValue] = useState("#2563eb");
  return (
    <>
      <label htmlFor="accent">Accent</label>
      <ColorInput
        id="accent"
        name="accent"
        value={value}
        onValueChange={(next) => {
          spy?.(next);
          setValue(next);
        }}
        pickerLabel="Pick accent colour"
        swatches={["#2563eb", "#16a34a"]}
      />
      <button
        type="button"
        onClick={() => {
          setValue("#000000");
        }}
      >
        reset
      </button>
    </>
  );
}

test("the picker and the text field show the value; the label names the text field", () => {
  const { container } = render(<Harness />);

  expect(picker().value).toBe("#2563eb");
  expect(text().value).toBe("#2563eb");
  expect(container.querySelector("[data-slot=color-input]")).not.toBeNull();
});

test("name goes on the picker, not on the text field", () => {
  render(<Harness />);

  expect(picker().name).toBe("accent");
  expect(text().hasAttribute("name")).toBe(false);
});

test("the text field is a plain hex field", () => {
  render(<Harness />);

  expect(text().getAttribute("spellcheck")).toBe("false");
  expect(text().getAttribute("autocomplete")).toBe("off");
  expect(text().maxLength).toBe(7);
});

test("the picker offers the swatches through a datalist", () => {
  const { container } = render(<Harness />);
  const options = container.querySelectorAll<HTMLOptionElement>("datalist option");

  expect(picker().getAttribute("list")).toBe(container.querySelector("datalist")?.id);
  expect(Array.from(options, (option) => option.value)).toStrictEqual(["#2563eb", "#16a34a"]);
});

test("the picker reports the lowercase value", () => {
  const spy = vi.fn<(value: string) => void>();
  render(<Harness spy={spy} />);

  fireEvent.change(picker(), { target: { value: "#16A34A" } });

  expect(spy).toHaveBeenCalledWith("#16a34a");
  expect(text().value).toBe("#16a34a");
});

test("a valid draft reports the normal form while the text stays as typed", () => {
  const spy = vi.fn<(value: string) => void>();
  render(<Harness spy={spy} />);

  fireEvent.change(text(), { target: { value: "#ABC" } });

  expect(spy).toHaveBeenLastCalledWith("#aabbcc");
  expect(text().value).toBe("#ABC");
  expect(picker().value).toBe("#aabbcc");
});

test("an invalid draft reports nothing, and blur restores the value", () => {
  const spy = vi.fn<(value: string) => void>();
  render(<Harness spy={spy} />);

  fireEvent.change(text(), { target: { value: "#12" } });

  expect(spy).not.toHaveBeenCalled();
  expect(text().value).toBe("#12");

  fireEvent.blur(text());

  expect(text().value).toBe("#2563eb");
});

test("a value from outside replaces the draft", () => {
  render(<Harness />);
  fireEvent.change(text(), { target: { value: "#12" } });

  fireEvent.click(screen.getByRole("button", { name: "reset" }));

  expect(text().value).toBe("#000000");
});

test("disabled and aria-invalid reach the controls", () => {
  render(
    <ColorInput aria-label="Accent" value="#000000" onValueChange={noop} pickerLabel="Pick" disabled aria-invalid />,
  );

  expect(text().disabled).toBe(true);
  expect(text().getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByLabelText<HTMLInputElement>("Pick").disabled).toBe(true);
});

test("className reaches the root", () => {
  const { container } = render(
    <ColorInput aria-label="Accent" value="#000000" onValueChange={noop} pickerLabel="Pick" className="x-root" />,
  );

  expect(container.querySelector("[data-slot=color-input]")?.className).toContain("x-root");
});
