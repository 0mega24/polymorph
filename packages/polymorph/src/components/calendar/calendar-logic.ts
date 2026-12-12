import { addDays, addMonths, addYears, DAYS_PER_WEEK, endOfWeek, isIsoDate, startOfWeek } from "../../lib/date.ts";
import type { DateRange, WeekStart } from "../../lib/date.ts";
import type { CalendarOptions, CalendarProps } from "./calendar.types.ts";

/** One selection shape for both modes: a single day is a range of one day. An invalid date counts as no value. */
export function toRange(value: string | DateRange | undefined): DateRange | undefined {
  if (typeof value === "string") {
    return isIsoDate(value) ? { start: value, end: value } : undefined;
  }
  return value !== undefined && isIsoDate(value.start) && isIsoDate(value.end) ? value : undefined;
}

export function isOutside(
  iso: string,
  { min, max, disabled }: Pick<CalendarOptions, "min" | "max" | "disabled">,
): boolean {
  return (min !== undefined && iso < min) || (max !== undefined && iso > max) || disabled?.(iso) === true;
}

/** The day inside `min` and `max` nearest to `iso`: a calendar must not open on a month where nothing can be picked. */
export function clampDay(iso: string, { min, max }: Pick<CalendarOptions, "min" | "max">): string {
  if (min !== undefined && iso < min) {
    return min;
  }
  return max !== undefined && iso > max ? max : iso;
}

export type Picks = {
  mode: "single" | "range";
  selection: DateRange | undefined;
  /** The first day of a range that waits for its second pick. */
  anchor: string | undefined;
  /** The day under the pointer or focus while an anchor waits. */
  preview: string | undefined;
};

export type Marks = {
  selected: boolean;
  rangeStart: boolean;
  rangeEnd: boolean;
  inRange: boolean;
  /** `aria-selected`: the picked days only, never a preview. */
  chosen: boolean;
};

const NO_MARKS: Marks = { selected: false, rangeStart: false, rangeEnd: false, inRange: false, chosen: false };

// A range that waits for its second pick: only the anchor is chosen; the days up to the preview are marked.
function previewMarks(iso: string, anchor: string, preview: string | undefined): Marks {
  const other = preview ?? anchor;
  const [low, high] = anchor < other ? [anchor, other] : [other, anchor];
  const isAnchor = iso === anchor;
  return {
    selected: isAnchor,
    rangeStart: isAnchor,
    rangeEnd: false,
    inRange: low < iso && iso < high,
    chosen: isAnchor,
  };
}

/** Compares ISO strings: the order of the dates is the order of the text. */
export function dayMarks(iso: string, { mode, selection, anchor, preview }: Picks): Marks {
  if (anchor !== undefined) {
    return previewMarks(iso, anchor, preview);
  }
  if (selection === undefined) {
    return NO_MARKS;
  }
  const isStart = iso === selection.start;
  const isEnd = iso === selection.end;
  return {
    selected: isStart || isEnd,
    rangeStart: mode === "range" && isStart,
    rangeEnd: mode === "range" && isEnd,
    inRange: selection.start < iso && iso < selection.end,
    chosen: selection.start <= iso && iso <= selection.end,
  };
}

type Step = { iso: string; weekStartsOn: WeekStart; shift: boolean; dir: 1 | -1 };

const MOVES = new Map<string, (step: Step) => string>([
  ["ArrowLeft", ({ iso, dir }) => addDays(iso, -dir)],
  ["ArrowRight", ({ iso, dir }) => addDays(iso, dir)],
  ["ArrowUp", ({ iso }) => addDays(iso, -DAYS_PER_WEEK)],
  ["ArrowDown", ({ iso }) => addDays(iso, DAYS_PER_WEEK)],
  ["PageUp", ({ iso, shift }) => (shift ? addYears(iso, -1) : addMonths(iso, -1))],
  ["PageDown", ({ iso, shift }) => (shift ? addYears(iso, 1) : addMonths(iso, 1))],
  ["Home", ({ iso, weekStartsOn }) => startOfWeek(iso, weekStartsOn)],
  ["End", ({ iso, weekStartsOn }) => endOfWeek(iso, weekStartsOn)],
]);

/** The day a key moves to, or `undefined` for a key the grid does not use. */
export const moveTarget = (key: string, step: Step): string | undefined => MOVES.get(key)?.(step);

const OWN_PROPS = new Set([
  "mode",
  "value",
  "defaultValue",
  "onValueChange",
  "min",
  "max",
  "disabled",
  "locale",
  "weekStartsOn",
  "labels",
  "className",
]);

/** The props for the root div: what is left when the Calendar's own props are taken out. */
export const domProps = (props: CalendarProps): Record<string, unknown> =>
  Object.fromEntries(Object.entries(props).filter(([key]) => !OWN_PROPS.has(key)));

const flag = (on: boolean): true | undefined => (on ? true : undefined);

type DayAttributes = Record<`data-${string}`, true | undefined>;

/** The data attributes the styles read; an attribute that is off is left out. */
export const dayAttributes = ({
  marks,
  today,
  disabled,
}: {
  marks: Marks;
  today: boolean;
  disabled: boolean;
}): DayAttributes => ({
  "data-today": flag(today),
  "data-disabled": flag(disabled),
  "data-selected": flag(marks.selected),
  "data-range-start": flag(marks.rangeStart),
  "data-range-end": flag(marks.rangeEnd),
  "data-in-range": flag(marks.inRange),
});
