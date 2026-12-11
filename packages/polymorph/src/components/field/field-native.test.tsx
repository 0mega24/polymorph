// @vitest-environment happy-dom
// The admin app uses the native date and select controls (owner decision, no custom part). These tests prove that
// they work inside a Field: label, description, invalid state, native validation and the touch target size.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { Input } from "../input/input.tsx";
import { NativeSelect, NativeSelectOption } from "../native-select/native-select.tsx";
import { FieldError } from "./field-error.tsx";
import { Field, FieldDescription, FieldLabel } from "./field.tsx";

afterEach(cleanup);

function Example({ invalid = false }: { invalid?: boolean }) {
  return (
    <form aria-label="Release">
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor="start">Start date</FieldLabel>
        <Input
          id="start"
          type="date"
          min="2026-01-01"
          max="2026-12-31"
          required
          aria-invalid={invalid || undefined}
          aria-describedby="start-help"
        />
        <FieldDescription id="start-help">The first day of the release.</FieldDescription>
      </Field>
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor="channel">Channel</FieldLabel>
        <NativeSelect
          id="channel"
          required
          defaultValue=""
          aria-invalid={invalid || undefined}
          aria-describedby="channel-error"
        >
          <NativeSelectOption value="">Choose a channel</NativeSelectOption>
          <NativeSelectOption value="beta">Beta</NativeSelectOption>
          <NativeSelectOption value="stable">Stable</NativeSelectOption>
        </NativeSelect>
        {invalid ? <FieldError id="channel-error" errors={[{ message: "Choose a channel." }]} /> : null}
      </Field>
    </form>
  );
}

test("the date input is labelled and described by its field", () => {
  render(<Example />);
  const date = screen.getByLabelText<HTMLInputElement>("Start date");

  expect(date.type).toBe("date");
  expect(date.min).toBe("2026-01-01");
  expect(date.getAttribute("aria-describedby")).toBe("start-help");
  expect(date.className).toContain("pointer-coarse:h-11");
});

test("the native select is a labelled combobox that takes a value", () => {
  render(<Example />);
  const select = screen.getByRole<HTMLSelectElement>("combobox", { name: "Channel" });

  fireEvent.change(select, { target: { value: "stable" } });

  expect(select.value).toBe("stable");
  expect(select.className).toContain("pointer-coarse:h-11");
});

test("native validation: both controls are required, so the empty form is invalid", () => {
  render(<Example />);
  const form = screen.getByRole<HTMLFormElement>("form", { name: "Release" });

  expect(form.checkValidity()).toBe(false);

  fireEvent.change(screen.getByLabelText("Start date"), { target: { value: "2026-03-01" } });

  expect(form.checkValidity()).toBe(false);

  fireEvent.change(screen.getByRole("combobox", { name: "Channel" }), { target: { value: "beta" } });

  expect(form.checkValidity()).toBe(true);
});

test("an invalid field colours its text and both controls get the destructive border", () => {
  render(<Example invalid />);

  expect(screen.getByLabelText("Start date").className).toContain("aria-invalid:border-destructive");
  expect(screen.getByRole("combobox", { name: "Channel" }).getAttribute("aria-invalid")).toBe("true");
  expect(screen.getByRole("alert").textContent).toBe("Choose a channel.");
  expect(screen.getByText("Channel").closest("[data-slot=field]")?.className).toContain(
    "data-[invalid=true]:text-destructive",
  );
});
