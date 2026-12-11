// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Input } from "../input/input.tsx";
import { FieldError } from "./field-error.tsx";
import { fieldProps } from "./field-props.ts";
import { FieldGroup, FieldLegend, FieldSet } from "./field-set.tsx";
import { Field, FieldContent, FieldDescription, FieldLabel } from "./field.tsx";

afterEach(cleanup);

test("a field groups a labelled control with its description", () => {
  render(
    <FieldSet>
      <FieldLegend>Profile</FieldLegend>
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <FieldDescription>Shown on your profile.</FieldDescription>
          </FieldContent>
          <Input id="name" />
        </Field>
      </FieldGroup>
    </FieldSet>,
  );

  screen.getByRole("textbox", { name: "Name" });

  expect(screen.getByRole("group", { name: "Profile" }).dataset["slot"]).toBe("field-set");

  const field = screen.getByText("Shown on your profile.").closest<HTMLElement>("[data-slot=field]");

  expect(field?.dataset["orientation"]).toBe("responsive");
  expect(field?.className).toContain("@md/field-group:flex-row");
  expect(screen.getByText("Name").dataset["slot"]).toBe("field-label");
});

test("defaults to vertical and the legend to the legend variant", () => {
  render(
    <FieldSet>
      <FieldLegend variant="label">Plan</FieldLegend>
      <Field data-testid="field" />
    </FieldSet>,
  );

  expect(screen.getByTestId("field").dataset["orientation"]).toBe("vertical");
  expect(screen.getByText("Plan").dataset["variant"]).toBe("label");
});

test("field error shows children as an alert", () => {
  render(<FieldError>Required</FieldError>);

  expect(screen.getByRole("alert").textContent).toBe("Required");
});

test("field error shows one message as text and several, de-duplicated, as a list", () => {
  const { rerender } = render(<FieldError errors={[{ message: "Too short" }, undefined, { message: "Too short" }]} />);

  expect(screen.getByRole("alert").textContent).toBe("Too short");

  rerender(<FieldError errors={[{ message: "Too short" }, { message: "Needs a digit" }, { message: "Too short" }]} />);

  expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toStrictEqual(["Too short", "Needs a digit"]);
});

test("field error renders nothing without messages", () => {
  const { container, rerender } = render(<FieldError errors={[]} />);

  expect(container.innerHTML).toBe("");

  rerender(<FieldError errors={[{}, undefined]} />);

  expect(container.innerHTML).toBe("");

  rerender(<FieldError />);

  expect(screen.queryByRole("alert")).toBeNull();
});

test("fieldProps wires the label, the description and the error to the control", () => {
  const props = fieldProps("email", { description: true, error: true });
  render(
    <Field data-testid="field">
      <FieldLabel {...props.label}>Email</FieldLabel>
      <Input {...props.control} />
      <FieldDescription {...props.description}>Work address.</FieldDescription>
      <FieldError {...props.error}>Not an email.</FieldError>
    </Field>,
  );

  const input = screen.getByRole("textbox", { name: "Email" });

  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(input.getAttribute("aria-describedby")).toBe("email-description email-error");
  expect(screen.getByRole("textbox", { description: "Work address. Not an email." })).toBe(input);
});

test("a field turns destructive when a descendant is aria-invalid", () => {
  render(<Field data-testid="field" />);

  expect(screen.getByTestId("field").className).toContain("has-[[aria-invalid=true]]:text-destructive");
});
