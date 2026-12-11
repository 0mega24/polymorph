// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "./input-group.tsx";

afterEach(cleanup);

test("clicking an addon focuses the control", () => {
  render(
    <InputGroup>
      <InputGroupInput aria-label="Search" />
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
    </InputGroup>,
  );
  fireEvent.click(screen.getByText("https://"));
  const input = screen.getByRole("textbox", { name: "Search" });

  expect(document.activeElement).toBe(input);
  expect(input.dataset["slot"]).toBe("input-group-control");
  expect(screen.getByText("https://").parentElement?.dataset["align"]).toBe("inline-start");
});

test("clicking a button in an addon runs the button, not the focus shortcut", () => {
  const onClick = vi.fn<() => void>();
  render(
    <InputGroup>
      <InputGroupTextarea aria-label="Message" />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="sm" onClick={onClick}>
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>,
  );
  const button = screen.getByRole("button", { name: "Send" });
  fireEvent.click(button);

  expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ type: "click" }));
  expect(document.activeElement).not.toBe(screen.getByRole("textbox"));
  expect(button.getAttribute("type")).toBe("button");
  expect(button.dataset["size"]).toBe("sm");
  expect(button.className).toContain("hit-area");
});

test("the group is a fieldset that disables its controls", () => {
  render(
    <InputGroup disabled>
      <InputGroupInput aria-label="Amount" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="Clear">
          x
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>,
  );
  // The browser disables every control inside a disabled fieldset (happy-dom does not emulate that part).
  const group = screen.getByRole("group");

  expect(group.tagName).toBe("FIELDSET");
  expect(group.dataset["slot"]).toBe("input-group");
  expect(group).toHaveProperty("disabled", true);
});
