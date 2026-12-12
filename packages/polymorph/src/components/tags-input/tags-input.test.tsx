// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { TagsInput } from "./tags-input.tsx";
import type { TagsInputProps } from "./tags-input.tsx";

afterEach(cleanup);

type Extra = Partial<Omit<TagsInputProps, "value" | "onValueChange">> & { initial?: string[] };

const NONE: string[] = [];

function Harness({ initial = NONE, ...rest }: Extra): ReactElement {
  const [value, setValue] = useState(initial);
  return (
    <form aria-label="form">
      <TagsInput
        aria-label="Tags"
        name="tags"
        value={value}
        onValueChange={setValue}
        removeLabel={(tag) => `Remove ${tag}`}
        countLabel={(count) => `${count} tags`}
        {...rest}
      />
    </form>
  );
}

const field = (): HTMLInputElement => screen.getByRole<HTMLInputElement>("textbox", { name: "Tags" });
const type = (text: string): void => {
  fireEvent.change(field(), { target: { value: text } });
};
/** Returns false when the handler called preventDefault, like fireEvent. */
const press = (key: string): boolean => fireEvent.keyDown(field(), { key });

const hidden = (): string[] =>
  [...document.querySelectorAll<HTMLInputElement>("input[type=hidden]")].map((el) => el.value);

test("enter adds the trimmed text and clears the input, and does not submit the form", () => {
  render(<Harness />);

  type("  design ");
  const notPrevented = press("Enter");

  expect(notPrevented).toBe(false);
  expect(screen.queryByText("design")).not.toBeNull();
  expect(field().value).toBe("");
  expect(hidden()).toStrictEqual(["design"]);
});

test("a comma adds the tag, and empty or duplicate text adds nothing", () => {
  render(<Harness initial={["news"]} />);

  type("a");
  press(",");
  press("Enter");
  type("news");
  press("Enter");

  expect(hidden()).toStrictEqual(["news", "a"]);
  expect(field().value).toBe("");
});

test("enter with empty text is left to the form", () => {
  render(<Harness />);

  expect(press("Enter")).toBe(true);
});

test("backspace in an empty input removes the last tag, but not while there is text", () => {
  render(<Harness initial={["a", "b"]} />);

  type("x");
  press("Backspace");

  expect(hidden()).toStrictEqual(["a", "b"]);

  type("");
  press("Backspace");

  expect(hidden()).toStrictEqual(["a"]);
});

test("blur adds the pending text", () => {
  render(<Harness />);

  type("late");
  fireEvent.blur(field());

  expect(hidden()).toStrictEqual(["late"]);
});

test("the remove button removes its tag and focuses the input", () => {
  render(<Harness initial={["a", "b"]} />);

  fireEvent.click(screen.getByRole("button", { name: "Remove a" }));

  expect(hidden()).toStrictEqual(["b"]);
  expect(document.activeElement).toBe(field());
});

test("hidden inputs carry the name, and the text input does not", () => {
  render(<Harness initial={["a", "b"]} />);
  const names = [...document.querySelectorAll("input[type=hidden]")].map((el) => el.getAttribute("name"));
  const form = screen.getByRole<HTMLFormElement>("form");

  expect(names).toStrictEqual(["tags", "tags"]);
  expect(field().getAttribute("name")).toBeNull();
  expect(new FormData(form).getAll("tags")).toStrictEqual(["a", "b"]);
});

test("announces the count in a polite live region", () => {
  render(<Harness initial={["a"]} />);

  expect(screen.getByRole("status").textContent).toBe("1 tags");
  expect(screen.getByRole("status").getAttribute("aria-live")).toBe("polite");

  type("b");
  press("Enter");

  expect(screen.getByRole("status").textContent).toBe("2 tags");
});

test("suggestions fill a datalist that the input points at", () => {
  render(<Harness suggestions={["design", "news"]} />);
  const input = screen.getByRole("combobox", { name: "Tags" });
  const id = CSS.escape(String(input.getAttribute("list")));
  const options = document.querySelectorAll<HTMLOptionElement>(`datalist#${id} option`);

  expect([...options].map((o) => o.value)).toStrictEqual(["design", "news"]);
});

test("without suggestions the input has no list", () => {
  render(<Harness />);

  expect(field().hasAttribute("list")).toBe(false);
});

test("disabled disables the input and every remove button", () => {
  render(<Harness initial={["a"]} disabled />);

  expect(field().disabled).toBe(true);
  expect(screen.getByRole("button", { name: "Remove a" }).closest("fieldset")?.disabled).toBe(true);
});

test("props reach the text input, className reaches the root, aria-invalid is kept", () => {
  render(<Harness placeholder="Add" aria-invalid className="custom" />);
  const input = field();

  expect(input.getAttribute("placeholder")).toBe("Add");
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.closest("[data-slot=tags-input]")?.className).toContain("custom");
});

test("typing does not call onValueChange", () => {
  const onValueChange = vi.fn<(value: string[]) => void>();
  render(
    <TagsInput aria-label="Tags" value={[]} onValueChange={onValueChange} removeLabel={(t) => t} countLabel={String} />,
  );

  fireEvent.change(screen.getByRole("textbox", { name: "Tags" }), { target: { value: "x" } });

  expect(onValueChange).not.toHaveBeenCalled();
});

test("backspace with no tags does not report a change", () => {
  const onValueChange = vi.fn<(value: string[]) => void>();
  render(
    <TagsInput
      aria-label="Tags"
      value={NONE}
      onValueChange={onValueChange}
      removeLabel={(tag) => `Remove ${tag}`}
      countLabel={(count) => `${count} tags`}
    />,
  );
  press("Backspace");

  expect(onValueChange.mock.calls).toStrictEqual([]);
});
