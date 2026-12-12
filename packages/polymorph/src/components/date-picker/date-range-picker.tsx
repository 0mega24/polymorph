"use client";

import { useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { formatMediumRange, isIsoDate } from "../../lib/date.ts";
import type { DateRange } from "../../lib/date.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Calendar } from "../calendar/calendar.tsx";
import type { CalendarOptions } from "../calendar/calendar.types.ts";
import { PickerPopover } from "./picker-popover.tsx";
import type { PickerContainerProps } from "./picker-popover.tsx";

export type DateRangePickerProps = Omit<ComponentProps<"button">, "children" | "defaultValue" | "value" | "name"> &
  CalendarOptions &
  PickerContainerProps & {
    /** The names of the two hidden inputs, the start and the end (empty strings when there is no range). */
    name?: readonly [string, string] | undefined;
    /** The selected range, when the app keeps the state. */
    value?: DateRange | undefined;
    /** The first range when the picker keeps its own state. */
    defaultValue?: DateRange | undefined;
    /** Called when the second day is picked, with the two days in order. */
    onValueChange?: ((value: DateRange) => void) | undefined;
    /** The trigger text when there is no range. Required: the library has no UI text of its own. */
    placeholder: string;
  };

// A range is complete or absent: an invalid day, or an end before the start, counts as no range.
const completeRange = (range: DateRange | undefined): DateRange | undefined =>
  range !== undefined && isIsoDate(range.start) && isIsoDate(range.end) && range.start <= range.end ? range : undefined;

/**
 * A button that opens a `Calendar` in a popover to pick a range of days (`YYYY-MM-DD` strings). The other props go on
 * the trigger, so `FieldLabel htmlFor` works. The popover closes on the second pick. It has no preset ranges: the app
 * puts its own buttons ("last 7 days") next to it and sets `value`.
 */
export function DateRangePicker(ownProps: DateRangePickerProps): ReactElement {
  const { name, value, defaultValue, onValueChange, placeholder, className, ...rest } = useDefaults(
    "DateRangePicker",
    ownProps,
  );
  const { min, max, disabled, locale, weekStartsOn, labels, ...trigger } = rest;
  const options = { min, max, disabled, locale, weekStartsOn, labels };
  const [own, setOwn] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const current = completeRange(value ?? own);
  return (
    <>
      <PickerPopover
        kind="date-range-picker"
        open={open}
        onOpenChange={setOpen}
        text={current === undefined ? placeholder : formatMediumRange(current, locale)}
        empty={current === undefined}
        className={className}
        {...trigger}
      >
        <Calendar
          {...options}
          mode="range"
          value={current}
          onValueChange={(next) => {
            setOwn(next);
            onValueChange?.(next);
            setOpen(false);
          }}
        />
      </PickerPopover>
      {name === undefined ? null : (
        <>
          <input type="hidden" name={name[0]} value={current?.start ?? ""} />
          <input type="hidden" name={name[1]} value={current?.end ?? ""} />
        </>
      )}
    </>
  );
}
