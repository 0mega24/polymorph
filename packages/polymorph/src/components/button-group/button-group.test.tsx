// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Button } from "../button/button.tsx";
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group.tsx";

afterEach(cleanup);

test("groups buttons under one name and wraps horizontally", () => {
  render(
    <ButtonGroup aria-label="Pages">
      <ButtonGroupText>Page</ButtonGroupText>
      <Button>Previous</Button>
      <ButtonGroupSeparator />
      <Button>Next</Button>
    </ButtonGroup>,
  );
  const group = screen.getByRole("group", { name: "Pages" });

  expect(group.dataset["orientation"]).toBe("horizontal");
  expect(group.className).toContain("flex-wrap");
  expect(screen.getByText("Page").dataset["slot"]).toBe("button-group-text");

  const separator = group.querySelector<HTMLElement>("[data-slot=button-group-separator]");

  expect(separator?.dataset["orientation"]).toBe("vertical");
  expect(separator?.getAttribute("role")).toBe("none");
});

test("vertical groups stack and a disabled group is a disabled fieldset", () => {
  render(
    <ButtonGroup orientation="vertical" aria-label="Zoom" disabled>
      <Button>In</Button>
      <Button>Out</Button>
    </ButtonGroup>,
  );
  const group = screen.getByRole("group");

  expect(group.className).toContain("flex-col");
  expect(group.tagName).toBe("FIELDSET");
  expect(group).toHaveProperty("disabled", true);
});

test("text can style its child, e.g. a label", () => {
  render(
    <ButtonGroup aria-label="Search">
      <ButtonGroupText asChild>
        <label htmlFor="q">Query</label>
      </ButtonGroupText>
      <input id="q" />
      <ButtonGroupSeparator orientation="horizontal" decorative={false} />
    </ButtonGroup>,
  );

  screen.getByRole("textbox", { name: "Query" });

  expect(screen.getByText("Query").tagName).toBe("LABEL");
  expect(screen.getByRole("separator").dataset["orientation"]).toBe("horizontal");
});
