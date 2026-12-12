// Dates are ISO strings `YYYY-MM-DD`. Inside, a date is a local-time Date at midnight and is read back with the local
// getters, so the result does not depend on the time zone. Text comes from Intl only (no date-fns locales).
import {
  addDays as addDaysDate,
  addMonths as addMonthsDate,
  addYears as addYearsDate,
  endOfWeek as endOfWeekDate,
  startOfWeek as startOfWeekDate,
} from "date-fns";

// oxlint-disable-next-line no-magic-numbers -- the seven days
export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type DateRange = { start: string; end: string };

export const DAYS_PER_WEEK = 7;
const GRID_WEEKS = 6;
const YEAR_DIGITS = 4;
const MONTH_PREFIX = 7; // length of `YYYY-MM`
// A Sunday: any week would do, this one is far from a daylight saving change in most zones.
const SUNDAY = "2023-01-01";

const pad = (value: number, length: number): string => String(value).padStart(length, "0");

export function parseIso(iso: string): Date {
  const [year = 0, month = 1, day = 1] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function toIso(date: Date): string {
  return `${pad(date.getFullYear(), YEAR_DIGITS)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`;
}

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/u.test(value) && toIso(parseIso(value)) === value;
}

export const todayIso = (): string => toIso(new Date());

export const addDays = (iso: string, count: number): string => toIso(addDaysDate(parseIso(iso), count));
export const addMonths = (iso: string, count: number): string => toIso(addMonthsDate(parseIso(iso), count));
export const addYears = (iso: string, count: number): string => toIso(addYearsDate(parseIso(iso), count));

export const startOfWeek = (iso: string, weekStartsOn: WeekStart): string =>
  toIso(startOfWeekDate(parseIso(iso), { weekStartsOn }));
export const endOfWeek = (iso: string, weekStartsOn: WeekStart): string =>
  toIso(endOfWeekDate(parseIso(iso), { weekStartsOn }));

export const startOfMonth = (iso: string): string => `${iso.slice(0, MONTH_PREFIX)}-01`;
export const isSameMonth = (a: string, b: string): boolean => a.slice(0, MONTH_PREFIX) === b.slice(0, MONTH_PREFIX);

/** Six weeks of seven days, from the start of the week that holds the 1st. */
export function monthGrid(iso: string, weekStartsOn: WeekStart): string[][] {
  const first = startOfWeek(startOfMonth(iso), weekStartsOn);
  return Array.from({ length: GRID_WEEKS }, (_, week) =>
    Array.from({ length: DAYS_PER_WEEK }, (_day, day) => addDays(first, week * DAYS_PER_WEEK + day)),
  );
}

/** The month caption, the full day label (for screen readers) and the day number. Make them once for each render. */
export function dateFormats(locale: string | undefined): Record<"caption" | "day" | "number", Intl.DateTimeFormat> {
  return {
    caption: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }),
    day: new Intl.DateTimeFormat(locale, { dateStyle: "full" }),
    number: new Intl.DateTimeFormat(locale, { day: "numeric" }),
  };
}

/** A date as the locale writes it in a trigger or a list, for example `Mar 12, 2025`. */
export const formatMediumDate = (iso: string, locale: string | undefined): string =>
  new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(parseIso(iso));

/** A range as the locale writes it in a trigger, for example `Mar 3 – 9, 2025`. */
export const formatMediumRange = (range: DateRange, locale: string | undefined): string =>
  new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).formatRange(parseIso(range.start), parseIso(range.end));

/** Short and long weekday names, first day of the week first. */
export function weekdayNames(locale: string | undefined, weekStartsOn: WeekStart): { short: string; long: string }[] {
  const short = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const long = new Intl.DateTimeFormat(locale, { weekday: "long" });
  return Array.from({ length: DAYS_PER_WEEK }, (_, index) => {
    const day = parseIso(addDays(SUNDAY, weekStartsOn + index));
    return { short: short.format(day), long: long.format(day) };
  });
}
