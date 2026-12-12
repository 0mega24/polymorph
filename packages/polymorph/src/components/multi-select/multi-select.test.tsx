// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test } from "vitest";

import { ComboboxContent } from "../combobox/combobox-content.tsx";
import { ComboboxInput } from "../combobox/combobox-input.tsx";
import { ComboboxItem } from "../combobox/combobox-item.tsx";
import { MultiSelect } from "./multi-select.tsx";
import type { MultiSelectProps } from "./multi-select.tsx";

afterEach(cleanup);

function Example(props: Partial<MultiSelectProps> & { initial?: string[] }): ReactElement {
  const { initial = [], ...rest } = props;
  const [value, setValue] = useState(initial);
  return (
    <MultiSelect value={value} onValueChange={setValue} {...rest}>
      <ComboboxInput aria-label="Invite people" />
      <ComboboxContent emptyText="No one found">
        <ComboboxItem value="ana">Ana</ComboboxItem>
        <ComboboxItem value="ben">Ben</ComboboxItem>
        <ComboboxItem value="cy">Cy</ComboboxItem>
      </ComboboxContent>
    </MultiSelect>
  );
}

const input = (): HTMLInputElement => screen.getByRole<HTMLInputElement>("combobox");
const type = (text: string): void => {
  fireEvent.change(input(), { target: { value: text } });
};
const chips = (): string[] =>
  [...document.querySelectorAll('[data-slot="multi-select-chip"]')].map((chip) => chip.textContent ?? "");
const option = (name: string): HTMLElement => screen.getByRole("option", { name });

test("a click adds a value and keeps the popup open", () => {
  render(<Example />);
  fireEvent.click(input());
  fireEvent.click(option("Ana"));
  fireEvent.click(option("Ben"));

  expect(chips()).toStrictEqual(["ana", "ben"]);
  expect(screen.getByRole("listbox")).toBeInstanceOf(HTMLElement);
});

test("enter adds the active option", () => {
  render(<Example />);
  type("b");
  fireEvent.keyDown(input(), { key: "ArrowDown" });
  fireEvent.keyDown(input(), { key: "Enter" });

  expect(chips()).toStrictEqual(["ben"]);
  expect(screen.getByRole("listbox")).toBeInstanceOf(HTMLElement);
});

test("a chosen option toggles off", () => {
  render(<Example initial={["ana"]} />);
  fireEvent.click(input());

  expect(option("Ana").getAttribute("aria-selected")).toBe("true");

  fireEvent.click(option("Ana"));

  expect(chips()).toStrictEqual([]);
});

test("the query clears after a pick", () => {
  render(<Example />);
  type("be");
  fireEvent.click(option("Ben"));

  expect(input().value).toBe("");
});

test("backspace on an empty query removes the last value", () => {
  render(<Example initial={["ana", "ben"]} />);
  fireEvent.keyDown(input(), { key: "Backspace" });

  expect(chips()).toStrictEqual(["ana"]);
});

test("backspace with text in the query removes nothing", () => {
  render(<Example initial={["ana"]} />);
  type("x");
  fireEvent.keyDown(input(), { key: "Backspace" });

  expect(chips()).toStrictEqual(["ana"]);
});

test("the remove button removes its value and does not open the popup", () => {
  render(<Example initial={["ana", "ben"]} displayValue={(value) => value.toUpperCase()} />);
  fireEvent.click(screen.getByRole("button", { name: "Remove ANA" }));

  expect(chips()).toStrictEqual(["BEN"]);
  expect(screen.queryByRole("listbox")).toBeNull();
});

test("removeLabel names the remove buttons", () => {
  render(<Example initial={["ana"]} removeLabel={(text) => `Drop ${text}`} />);

  expect(screen.getByRole("button", { name: "Drop ana" })).toBeInstanceOf(HTMLElement);
});

test("name posts one hidden input per value", () => {
  const { container } = render(<Example initial={["ana", "ben"]} name="people" />);
  const hidden = [...container.querySelectorAll<HTMLInputElement>('input[type="hidden"][name="people"]')];

  expect(hidden.map((field) => field.value)).toStrictEqual(["ana", "ben"]);
});

test("a disabled root disables the input and shows no remove buttons", () => {
  render(<Example initial={["ana"]} disabled />);

  expect(input().disabled).toBe(true);
  expect(screen.queryByRole("button", { name: "Remove ana" })).toBeNull();
});

test("the listbox is multiselectable and the parts carry data-slot", () => {
  render(<Example initial={["ana"]} />);
  fireEvent.click(input());

  expect(screen.getByRole("listbox").getAttribute("aria-multiselectable")).toBe("true");
  expect(document.querySelector('[data-slot="multi-select-chip"]')).toBeInstanceOf(HTMLElement);
});

test("blur closes the popup and clears the query", () => {
  render(<Example />);
  type("be");
  fireEvent.blur(input());

  expect(screen.queryByRole("listbox")).toBeNull();
  expect(input().value).toBe("");
});

test("escape closes the popup and clears the query", () => {
  render(<Example />);
  type("be");
  fireEvent.keyDown(input(), { key: "Escape" });

  expect(screen.queryByRole("listbox")).toBeNull();
  expect(input().value).toBe("");
});
