import { expect, test } from "vitest";

import { fieldProps } from "./field-props.ts";

test("the label, control, description and error share one id", () => {
  const props = fieldProps("email");

  expect(props.label).toStrictEqual({ htmlFor: "email" });
  expect(props.control.id).toBe("email");
  expect(props.description).toStrictEqual({ id: "email-description" });
  expect(props.error).toStrictEqual({ id: "email-error" });
});

test.each([
  [{}, undefined],
  [{ description: true }, "email-description"],
  [{ error: true }, "email-error"],
  [{ description: true, error: true }, "email-description email-error"],
])("aria-describedby for %j", (state, describedBy) => {
  expect(fieldProps("email", state).control["aria-describedby"]).toBe(describedBy);
});

test("aria-invalid is set only with an error", () => {
  expect(fieldProps("email", { description: true }).control["aria-invalid"]).toBeUndefined();
  expect(fieldProps("email", { error: true }).control["aria-invalid"]).toBe(true);
});
