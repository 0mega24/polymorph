"use client";

import { useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { formatMediumDate, isIsoDate } from "../../lib/date.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Calendar } from "../calendar/calendar.tsx";
import type { CalendarOptions } from "../calendar/calendar.types.ts";
import { PickerPopover } from "./picker-popover.tsx";
import type { PickerContainerProps } from "./picker-popover.tsx";

export type DatePickerProps = Omit<ComponentProps<"button">, "children" | "defaultValue" | "value" | "name"> &
  CalendarOptions &
  PickerContainerProps & {
    /** The name of the hidden input that carries the ISO date (empty when none) in a form. */
    name?: string | undefined;
    /** The selected day (`YYYY-MM-DD`), when the app keeps the state. */
    value?: string | undefined;
    /** The first day when the picker keeps its own state. */
    defaultValue?: string | undefined;
    onValueChange?: ((value: string) => void) | undefined;
    /** The trigger text when there is no value. Required: the library has no UI text of its own. */
    placeholder: string;
  };

/**
 * A button that opens a `Calendar` in a popover to pick one day. Dates are `YYYY-MM-DD` strings. The other props go
 * on the trigger, so `FieldLabel htmlFor` works. The hidden input has no `required` check: use `Input type="date"`
 * when the form needs native validation.
 */
export function DatePicker(ownProps: DatePickerProps): ReactElement {
  const { name, value, defaultValue, onValueChange, placeholder, className, ...rest } = useDefaults(
    "DatePicker",
    ownProps,
  );
  const { min, max, disabled, locale, weekStartsOn, labels, ...trigger } = rest;
  const options = { min, max, disabled, locale, weekStartsOn, labels };
  const [own, setOwn] = useState(defaultValue ?? "");
  const [open, setOpen] = useState(false);
  // An invalid ISO string from the app counts as no value, as in Calendar.
  const given = value ?? own;
  const current = isIsoDate(given) ? given : "";
  return (
    <>
      <PickerPopover
        kind="date-picker"
        open={open}
        onOpenChange={setOpen}
        text={current === "" ? placeholder : formatMediumDate(current, locale)}
        empty={current === ""}
        className={className}
        {...trigger}
      >
        <Calendar
          {...options}
          mode="single"
          value={current === "" ? undefined : current}
          onValueChange={(next) => {
            setOwn(next);
            onValueChange?.(next);
            setOpen(false);
          }}
        />
      </PickerPopover>
      {name === undefined ? null : <input type="hidden" name={name} value={current} />}
    </>
  );
}
