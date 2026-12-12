"use client";

import { useRef, useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { calendarGlyph } from "../../icons/builtin/calendar.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { formatMediumDate, isIsoDate } from "../../lib/date.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Button } from "../button/button.tsx";
import { Calendar } from "../calendar/calendar.tsx";
import type { CalendarOptions } from "../calendar/calendar.types.ts";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover.tsx";

export type DatePickerProps = Omit<ComponentProps<"button">, "children" | "defaultValue" | "value" | "name"> &
  CalendarOptions & {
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
  const content = useRef<HTMLDivElement>(null);
  // An invalid ISO string from the app counts as no value, as in Calendar.
  const given = value ?? own;
  const current = isIsoDate(given) ? given : "";
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-slot="date-picker"
          className={cn(
            "w-full justify-start text-start font-normal",
            current === "" && "text-muted-foreground",
            className,
          )}
          {...trigger}
        >
          <ContextGlyph name="calendar">{calendarGlyph}</ContextGlyph>
          {current === "" ? placeholder : formatMediumDate(current, locale)}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        ref={content}
        data-slot="date-picker-content"
        className="w-auto p-2"
        // The APG date picker dialog starts on the day, not on the previous-month button.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          content.current?.querySelector<HTMLElement>('[data-slot="calendar-day"][tabindex="0"]')?.focus();
        }}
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
      </PopoverContent>
      {name === undefined ? null : <input type="hidden" name={name} value={current} />}
    </Popover>
  );
}
