// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import type { KeyboardEvent, ReactElement } from "react";
import { afterEach, expect, test, vi } from "vitest";

import { ComboboxContent } from "./combobox-content.tsx";
import { ComboboxInput } from "./combobox-input.tsx";
import { ComboboxGroup, ComboboxItem } from "./combobox-item.tsx";
import { Combobox } from "./combobox.tsx";
import type { ComboboxProps } from "./combobox.tsx";

afterEach(cleanup);

const noop = vi.fn<() => void>();

function Example(props: Partial<ComboboxProps> & { onPick?: (value: string) => void }): ReactElement {
  const { onPick, ...rest } = props;
  const [value, setValue] = useState("");
  return (
    <Combobox
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onPick?.(next);
      }}
      {...rest}
    >
      <ComboboxInput aria-label="Framework" />
      <ComboboxContent emptyText="No match">
        <ComboboxItem value="next">Next.js</ComboboxItem>
        <ComboboxItem value="nuxt">Nuxt</ComboboxItem>
        <ComboboxItem value="remix" disabled>
          Remix
        </ComboboxItem>
        <ComboboxItem value="astro" textValue="Astro site builder">
          <b>Astro</b>
        </ComboboxItem>
      </ComboboxContent>
    </Combobox>
  );
}

const input = (): HTMLInputElement => screen.getByRole<HTMLInputElement>("combobox");
const type = (text: string): void => {
  fireEvent.change(input(), { target: { value: text } });
};
const optionNames = (): string[] => screen.queryAllByRole("option").map((option) => option.textContent ?? "");

test("typing opens the list and filters case-insensitively by text value", () => {
  render(<Example />);
  type("NU");

  expect(optionNames()).toStrictEqual(["Nuxt"]);

  type("site");

  expect(optionNames()).toStrictEqual(["Astro"]);
});

test("filter off shows every item and reports the query", () => {
  const onQueryChange = vi.fn<(query: string) => void>();
  render(<Example filter={false} onQueryChange={onQueryChange} />);
  type("zzz");

  expect(optionNames()).toHaveLength(4);
  expect(onQueryChange).toHaveBeenCalledWith("zzz");
});

test("arrowDown opens, moves, and ArrowUp clamps at the first option", () => {
  render(<Example />);

  expect(input().getAttribute("aria-expanded")).toBe("false");
  expect(input().getAttribute("aria-activedescendant")).toBeNull();

  fireEvent.keyDown(input(), { key: "ArrowDown" });
  const [first, second] = screen.getAllByRole("option");

  expect(input().getAttribute("aria-expanded")).toBe("true");
  expect(input().getAttribute("aria-controls")).toBe(screen.getByRole("listbox").id);
  expect(input().getAttribute("aria-activedescendant")).toBe(first?.id);

  fireEvent.keyDown(input(), { key: "ArrowDown" });

  expect(input().getAttribute("aria-activedescendant")).toBe(second?.id);

  fireEvent.keyDown(input(), { key: "ArrowUp" });
  fireEvent.keyDown(input(), { key: "ArrowUp" });

  expect(input().getAttribute("aria-activedescendant")).toBe(first?.id);
});

test("arrowDown skips the disabled option and stops at the last", () => {
  render(<Example />);
  fireEvent.keyDown(input(), { key: "ArrowDown" });
  for (let step = 0; step < 5; step++) {
    fireEvent.keyDown(input(), { key: "ArrowDown" });
  }
  const active = screen
    .getAllByRole("option")
    .find((option) => option.id === input().getAttribute("aria-activedescendant"));

  expect(active?.textContent).toBe("Astro");
});

test("enter selects the active option, closes, and shows its display value", () => {
  const onPick = vi.fn<(value: string) => void>();
  render(<Example onPick={onPick} displayValue={(value) => value.toUpperCase()} />);
  type("nu");
  fireEvent.keyDown(input(), { key: "Enter" });

  expect(onPick).toHaveBeenCalledWith("nuxt");
  expect(input().value).toBe("NUXT");
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(input().getAttribute("aria-expanded")).toBe("false");
});

test("click selects an option and marks it selected on reopen", () => {
  render(<Example />);
  fireEvent.click(input());
  fireEvent.click(screen.getByRole("option", { name: "Next.js" }));

  expect(input().value).toBe("next");

  fireEvent.click(input());

  expect(screen.getByRole("option", { name: "Next.js" }).getAttribute("aria-selected")).toBe("true");
  expect(screen.getByRole("option", { name: "Nuxt" }).getAttribute("aria-selected")).toBe("false");
});

test("a disabled option cannot be selected", () => {
  const onPick = vi.fn<(value: string) => void>();
  render(<Example onPick={onPick} />);
  fireEvent.click(input());
  const remix = screen.getByRole("option", { name: "Remix" });
  fireEvent.click(remix);

  expect(remix.getAttribute("aria-disabled")).toBe("true");
  expect(onPick).not.toHaveBeenCalled();
});

test("pointer move sets the active option", () => {
  render(<Example />);
  fireEvent.click(input());
  const nuxt = screen.getByRole("option", { name: "Nuxt" });
  fireEvent.pointerMove(nuxt);

  expect(input().getAttribute("aria-activedescendant")).toBe(nuxt.id);
  expect(nuxt.dataset["active"]).toBe("true");
});

test("escape and blur clear the query and show the display value again", () => {
  render(<Example />);
  type("nu");
  fireEvent.keyDown(document.body, { key: "Escape" });

  expect(screen.queryByRole("listbox")).toBeNull();
  expect(input().value).toBe("");

  type("zz");
  fireEvent.blur(input());

  expect(screen.queryByRole("listbox")).toBeNull();
  expect(input().value).toBe("");
});

test("posts the value through one hidden input named by name", () => {
  const { container } = render(<Example name="framework" />);
  fireEvent.click(input());
  fireEvent.click(screen.getByRole("option", { name: "Nuxt" }));
  const hidden = container.querySelector<HTMLInputElement>('input[type="hidden"]');

  expect(hidden?.name).toBe("framework");
  expect(hidden?.value).toBe("nuxt");
});

test("shows the empty text beside the listbox when nothing matches", () => {
  render(<Example />);
  type("qqq");

  expect(screen.getByText("No match").closest('[role="listbox"]')).toBeNull();

  type("nu");

  expect(screen.queryByText("No match")).toBeNull();
});

test("a disabled combobox cannot be typed in", () => {
  render(<Example disabled />);

  expect(input().disabled).toBe(true);
});

test("a group has a label, hides without options, and every part has a data-slot", () => {
  render(
    <Combobox value="" onValueChange={noop}>
      <ComboboxInput aria-label="Team" />
      <ComboboxContent emptyText="None">
        <ComboboxGroup label="Design">
          <ComboboxItem value="a">Ada</ComboboxItem>
        </ComboboxGroup>
      </ComboboxContent>
    </Combobox>,
  );
  fireEvent.click(input());
  const group = screen.getByRole("group", { name: "Design" });

  expect(group.dataset["slot"]).toBe("combobox-group");
  expect(group.className).toContain("not-has-[[role=option]]:hidden");
  expect(input().dataset["slot"]).toBe("input-group-control");
  expect(screen.getByRole("listbox").dataset["slot"]).toBe("combobox-list");
  expect(screen.getByRole("option").dataset["slot"]).toBe("combobox-item");
  expect(document.querySelector('[data-slot="combobox-content"]')).not.toBeNull();
});

test("parts outside a Combobox throw a clear error", () => {
  const error = vi.spyOn(console, "error").mockReturnValue();

  expect(() => render(<ComboboxInput aria-label="x" />)).toThrow(/Combobox/u);

  error.mockRestore();
});

test("focus on the input keeps the list open, focus outside closes it", () => {
  render(<Example />);
  fireEvent.click(input());
  fireEvent.focusIn(input());

  expect(screen.queryByRole("listbox")).not.toBeNull();

  fireEvent.focusIn(document.body);

  expect(screen.queryByRole("listbox")).toBeNull();
});

test("a mouse down on an option does not take focus from the input", () => {
  render(<Example />);
  fireEvent.click(input());

  expect(fireEvent.mouseDown(screen.getByRole("option", { name: "Nuxt" }))).toBe(false);
});

test("a mouse down on the list itself (scrollbar, group label) does not take focus from the input", () => {
  render(<Example />);
  fireEvent.click(input());

  expect(fireEvent.mouseDown(screen.getByRole("listbox"))).toBe(false);
});

test("a keydown handler can stop the keys, and an item runs its own onClick", () => {
  const onKeyDown = vi.fn<(event: KeyboardEvent<HTMLInputElement>) => void>((event) => {
    event.preventDefault();
  });
  const onItemClick = vi.fn<() => void>();
  render(
    <Combobox value="" onValueChange={noop}>
      <ComboboxInput aria-label="Team" onKeyDown={onKeyDown} />
      <ComboboxContent emptyText="None">
        <ComboboxItem value="a" onClick={onItemClick}>
          Ada
        </ComboboxItem>
      </ComboboxContent>
    </Combobox>,
  );
  fireEvent.keyDown(input(), { key: "ArrowDown" });

  expect(onKeyDown).toHaveBeenCalledWith(expect.anything());
  expect(screen.queryByRole("listbox")).toBeNull();

  fireEvent.click(input());
  fireEvent.click(screen.getByRole("option"));

  expect(onItemClick).toHaveBeenCalledWith(expect.anything());
});

test("the single listbox is not multiselectable", () => {
  render(<Example />);
  type("n");

  expect(screen.getByRole("listbox").hasAttribute("aria-multiselectable")).toBe(false);
});
