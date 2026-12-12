import type { ComponentProps } from "react";

import type { DateRange, WeekStart } from "../../lib/date.ts";

export type CalendarSelection =
  | {
      mode: "single";
      /** The selected day (`YYYY-MM-DD`), when the app keeps the state. An invalid string counts as no value. */
      value?: string | undefined;
      /** The first selected day when the calendar keeps its own state. */
      defaultValue?: string | undefined;
      onValueChange?: ((value: string) => void) | undefined;
    }
  | {
      mode: "range";
      /** The selected days, when the app keeps the state. */
      value?: DateRange | undefined;
      /** The first range when the calendar keeps its own state. */
      defaultValue?: DateRange | undefined;
      /** Called when the second day is picked, with the two days in order. */
      onValueChange?: ((value: DateRange) => void) | undefined;
    };

export type CalendarOptions = {
  /** The first day that can be picked (`YYYY-MM-DD`). */
  min?: string | undefined;
  /** The last day that can be picked (`YYYY-MM-DD`). */
  max?: string | undefined;
  /** More days that cannot be picked. */
  disabled?: ((iso: string) => boolean) | undefined;
  /** A BCP 47 tag. `undefined` is the runtime locale. */
  locale?: string | undefined;
  /** The first day of the week: 0 is Sunday. Default 0. */
  weekStartsOn?: WeekStart | undefined;
  /** The screen-reader names of the two month buttons. */
  labels: { previousMonth: string; nextMonth: string };
};

export type CalendarProps = Omit<ComponentProps<"div">, "children" | "defaultValue"> &
  CalendarOptions &
  CalendarSelection;
