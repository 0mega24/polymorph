import type { ComponentProps, ReactElement } from "react";

import { getDefaults } from "../../provider/component-defaults.ts";

export type RelativeTimeProps = Omit<ComponentProps<"time">, "dateTime" | "children"> & {
  /** An ISO 8601 date or date-time ("2026-12-12", "2026-12-12T09:00Z"). */
  date: string;
  /** The time to count from, ISO 8601. Default: now. Set it in tests and stories. */
  now?: string;
  /** BCP 47 locale for the text; set it app-wide with component defaults. Default: the runtime's locale. */
  locale?: string;
};

const MS = 1000;
const MINUTE = 60;
const HOUR = 3600;
const DAY = 86_400;
const WEEK = 604_800;
const MONTH = 2_629_746; // 30.44 days
const YEAR = 31_556_952;

// Unit sizes in seconds, smallest first.
const UNITS: readonly (readonly [Intl.RelativeTimeFormatUnit, number])[] = [
  ["second", 1],
  ["minute", MINUTE],
  ["hour", HOUR],
  ["day", DAY],
  ["week", WEEK],
  ["month", MONTH],
  ["year", YEAR],
];

/** "3 minutes ago" for an ISO date. The full date is the `title`. An invalid date shows as given. */
export function RelativeTime(ownProps: RelativeTimeProps): ReactElement {
  const { date, now, locale, ...props } = getDefaults("RelativeTime", ownProps);
  const then = Date.parse(date);
  // oxlint-disable-next-line react/purity -- the clock is the point; `now` fixes it for tests
  const diff = (then - (now === undefined ? Date.now() : Date.parse(now))) / MS;
  let text = date;
  const title = Number.isNaN(diff)
    ? undefined
    : new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(then);
  if (!Number.isNaN(diff)) {
    let unit: Intl.RelativeTimeFormatUnit = "second";
    let size = 1;
    for (const entry of UNITS) {
      if (entry[1] <= Math.abs(diff)) {
        [unit, size] = entry;
      }
    }
    text = new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(
      Math.abs(diff) < 1 ? 0 : Math.round(diff / size),
      unit,
    );
  }
  return (
    <time
      data-slot="relative-time"
      dateTime={date}
      title={title}
      // Server and client clocks differ by seconds, so the text may differ after hydration.
      suppressHydrationWarning
      {...props}
    >
      {text}
    </time>
  );
}
