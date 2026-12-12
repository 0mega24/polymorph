import { Children, isValidElement } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { dateFormats, isIsoDate, isSameMonth, monthGrid, parseIso, weekdayNames } from "../../lib/date.ts";
import type { WeekStart } from "../../lib/date.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { monthViewClasses, monthViewEventVariants } from "./month-view.styles.ts";

export type MonthViewEventProps = ComponentProps<"a"> &
  VariantProps<typeof monthViewEventVariants> & {
    /** The day of the event (`YYYY-MM-DD`). An event outside the month, or with an invalid date, is not shown. */
    date: string;
    /** Render the child element (a router link, a `<button>`) with the event styling instead of an `<a>`. */
    asChild?: boolean;
  };

/** One event in a `MonthView`: a link on one line, truncated. `MonthView` reads its `date` to place it. */
export function MonthViewEvent(ownProps: MonthViewEventProps): ReactElement {
  const { className, variant, asChild = false, date: _date, ...props } = getDefaults("MonthViewEvent", ownProps);
  const Comp = asChild ? Slot : "a";
  return <Comp data-slot="month-view-event" className={monthViewEventVariants({ variant, className })} {...props} />;
}

export type MonthViewProps = Omit<ComponentProps<"div">, "children"> & {
  /** The month to show (`YYYY-MM`). An invalid month renders the caption and no rows. */
  month: string;
  /** The table caption, read by screen readers only. */
  label: string;
  /** `MonthViewEvent` elements. */
  children?: ReactNode;
  /** A BCP 47 tag. `undefined` is the runtime locale. */
  locale?: string | undefined;
  /** The first day of the week: 0 is Sunday. Default 0. */
  weekStartsOn?: WeekStart | undefined;
  /** Events to show in one day before the rest is hidden. Default: all. */
  maxEvents?: number | undefined;
  /** The "+N more" link or button of a day with hidden events. The app writes its text. */
  renderMore?: ((date: string, hidden: number) => ReactNode) | undefined;
};

// The event's `date` prop, read at run time: children are any nodes.
function eventDate(child: ReactNode): string | undefined {
  if (!isValidElement(child)) {
    return undefined;
  }
  const props: unknown = child.props;
  if (typeof props !== "object" || props === null || !("date" in props)) {
    return undefined;
  }
  return typeof props.date === "string" ? props.date : undefined;
}

function eventsByDate(children: ReactNode, month: string): Map<string, ReactNode[]> {
  const byDate = new Map<string, ReactNode[]>();
  // oxlint-disable-next-line react/no-react-children -- the events are the children: reading their `date` needs the list
  for (const child of Children.toArray(children)) {
    const date = eventDate(child);
    if (date !== undefined && isIsoDate(date) && isSameMonth(date, month)) {
      byDate.set(date, [...(byDate.get(date) ?? []), child]);
    }
  }
  return byDate;
}

const NO_EVENTS: ReactNode[] = [];

type DayProps = {
  iso: string;
  events: ReactNode[];
  formats: ReturnType<typeof dateFormats>;
  maxEvents: number;
  renderMore: MonthViewProps["renderMore"];
};

function Day({ iso, events, formats, maxEvents, renderMore }: DayProps): ReactElement {
  const shown = renderMore === undefined ? events : events.slice(0, maxEvents);
  const hidden = events.length - shown.length;
  const date = parseIso(iso);
  return (
    <td data-slot="month-view-day" data-empty={events.length === 0 || undefined} className={monthViewClasses.day}>
      <time dateTime={iso}>
        <span aria-hidden="true" className={monthViewClasses.number}>
          {formats.number.format(date)}
        </span>
        <span className={monthViewClasses.fullDate}>{formats.day.format(date)}</span>
      </time>
      {events.length === 0 ? null : (
        <ul className={monthViewClasses.events}>
          {shown.map((event, index) => (
            // oxlint-disable-next-line react/no-array-index-key -- events have no identity but their order
            <li key={index} className="min-w-0">
              {event}
            </li>
          ))}
          {hidden > 0 && renderMore !== undefined ? (
            <li data-slot="month-view-more" className="min-w-0">
              {renderMore(iso, hidden)}
            </li>
          ) : null}
        </ul>
      )}
    </td>
  );
}

type RowsProps = Pick<MonthViewProps, "month" | "locale" | "weekStartsOn" | "maxEvents" | "renderMore"> & {
  byDate: Map<string, ReactNode[]>;
};

function weekRows(props: RowsProps): ReactElement[] {
  const { month, weekStartsOn = 0, maxEvents = Infinity, renderMore, locale, byDate } = props;
  const formats = dateFormats(locale);
  return monthGrid(`${month}-01`, weekStartsOn)
    .filter((week) => week.some((iso) => isSameMonth(iso, month)))
    .map((week) => (
      <tr key={week[0]} className={monthViewClasses.row}>
        {week.map((iso) =>
          isSameMonth(iso, month) ? (
            <Day
              key={iso}
              iso={iso}
              events={byDate.get(iso) ?? NO_EVENTS}
              formats={formats}
              maxEvents={maxEvents}
              renderMore={renderMore}
            />
          ) : (
            // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- a day of another month: an empty cell
            <td key={iso} className={monthViewClasses.empty} />
          ),
        )}
      </tr>
    ));
}

/**
 * A month of events as a table: one cell for each day, the `MonthViewEvent` children in the cell of their `date`. On
 * a narrow container (under `@sm`) the same markup is an agenda. A server part: it has no today mark, because the
 * user's day is not known on the server. The app writes all text (`label`, `renderMore`).
 */
export function MonthView(ownProps: MonthViewProps): ReactElement {
  const {
    className,
    month,
    label,
    children,
    locale,
    weekStartsOn = 0,
    maxEvents,
    renderMore,
    ...props
  } = getDefaults("MonthView", ownProps);
  const valid = /^\d{4}-\d{2}$/u.test(month) && isIsoDate(`${month}-01`);
  return (
    <div data-slot="month-view" className={cn(monthViewClasses.root, className)} {...props}>
      <table className={monthViewClasses.table}>
        <caption className="sr-only">{label}</caption>
        {valid ? (
          <>
            <thead className={cn(monthViewClasses.section, "@max-sm:hidden")}>
              <tr className={monthViewClasses.row}>
                {weekdayNames(locale, weekStartsOn).map(({ short, long }) => (
                  <th key={long} scope="col" abbr={long} className={monthViewClasses.weekday}>
                    {short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className={monthViewClasses.section}>
              {weekRows({ month, locale, weekStartsOn, maxEvents, renderMore, byDate: eventsByDate(children, month) })}
            </tbody>
          </>
        ) : null}
      </table>
    </div>
  );
}
