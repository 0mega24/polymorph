import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { TimeSeriesCursor } from "./time-series-cursor.tsx";
import { TimeSeriesLines } from "./time-series-lines.tsx";
import {
  autoDomain,
  extent,
  formatAge,
  lastValue,
  spreadLabels,
  timeTicks,
  xPercent,
  yPercent,
} from "./time-series-scale.ts";
import type { Domain } from "./time-series-scale.ts";
import { place, seriesFill } from "./time-series.styles.ts";

export type TimeSeriesSeries = {
  /** The name at the line end, in the readout and in the summary. */
  label: string;
  /** One value for each time; `null` (or `NaN`) is a gap in the line. */
  values: readonly (number | null)[];
};

export type TimeSeriesProps = Omit<ComponentProps<"figure">, "children"> & {
  /** The name of the chart for assistive tech. */
  label: string;
  /** Epoch milliseconds, oldest first, one for each index of `values`. The last one is "now". */
  times: readonly number[];
  /** Up to five lines have their own colour (`chart-1` to `chart-5`); more repeat them. */
  series: readonly TimeSeriesSeries[];
  /** A fixed value scale. Default: from the lowest to the highest value (and the threshold). */
  domain?: readonly [number, number];
  /** A hairline at this value; the part of each line above it is drawn thicker in `signal`. */
  threshold?: number;
  /** The unit, for example `{ style: "percent" }` or `{ style: "unit", unit: "celsius" }`. */
  format?: Intl.NumberFormatOptions;
  /** BCP 47 locale for numbers and dates. Default: the runtime's locale. Set it when server and browser differ. */
  locale?: string;
  /** IANA time zone of the dates in the text (for example "UTC"). Set it when server and browser differ. */
  timeZone?: string;
};

// Height by container width, so a narrow column gets a compact chart.
const PLOT = "relative min-w-0 h-36 @md:h-48 @3xl:h-64 @7xl:h-96";
const END_LABELS = "relative w-28 @md:w-36 @3xl:w-44";
// A label is about 16px tall; this share of the plot height keeps neighbours apart down to 150px.
const LABEL_GAP = 12;

type Parts = {
  props: {
    times: readonly number[];
    series: readonly TimeSeriesSeries[];
    domain: Domain;
    locale: string | undefined;
    timeZone: string | undefined;
  };
  numbers: Intl.NumberFormat;
};

function EndLabels({ props, numbers }: Parts): ReactElement {
  const rows = props.series.flatMap(({ label, values }, index) => {
    const value = lastValue(values);
    return value === undefined ? [] : [{ label, index, value }];
  });
  const tops = spreadLabels(
    rows.map(({ value }) => yPercent(value, props.domain)),
    LABEL_GAP,
  );
  return (
    <ul aria-hidden="true" data-slot="time-series-end-labels" className={END_LABELS}>
      {rows.map(({ label, index, value }, row) => {
        const text = numbers.format(value);
        return (
          <li
            key={index}
            data-slot="time-series-end-label"
            title={`${label} ${text}`}
            className="absolute inset-x-0 flex -translate-y-1/2 items-center gap-1 ps-1"
            style={place(0, tops[row] ?? 0)}
          >
            <span className={cn("h-0.5 w-2 shrink-0", seriesFill(index))} />
            <span className="min-w-0 truncate">{label}</span>
            <span className="shrink-0 whitespace-nowrap tabular-nums">{text}</span>
          </li>
        );
      })}
    </ul>
  );
}

function TimeAxis({ props }: Parts): ReactElement {
  const [first = 0] = props.times;
  const last = props.times.at(-1) ?? 0;
  const ticks = timeTicks(props.times);
  return (
    <div aria-hidden="true" data-slot="time-series-x-axis" className="relative h-4 text-muted-foreground">
      {ticks.map((tick, index) => (
        <span
          key={tick}
          data-slot="time-series-tick"
          // Narrow charts keep every second tick, counted from "now", so the labels never touch.
          className={cn(
            "absolute -translate-x-1/2 whitespace-nowrap rtl:translate-x-1/2",
            (ticks.length - 1 - index) % 2 === 1 && "hidden @3xl:block",
          )}
          style={place(xPercent(tick, first, last))}
        >
          {formatAge(last - tick, props.locale)}
        </span>
      ))}
    </div>
  );
}

/** "10–50%", or "50%" for one value (`formatRange` of equal ends gives "~50%"). */
function rangeText(numbers: Intl.NumberFormat, values: readonly (number | null)[]): string {
  const found = extent(values);
  if (found === undefined) {
    return "";
  }
  return found[0] === found[1] ? numbers.format(found[0]) : numbers.formatRange(...found);
}

function Summary({ props, numbers }: Parts): ReactElement {
  const [first] = props.times;
  const last = props.times.at(-1);
  const dates = new Intl.DateTimeFormat(props.locale, {
    dateStyle: "medium",
    timeStyle: "short",
    ...(props.timeZone === undefined ? {} : { timeZone: props.timeZone }),
  });
  return (
    <div data-slot="time-series-summary" className="sr-only">
      {first === undefined || last === undefined ? null : <p>{dates.formatRange(first, last)}</p>}
      <ul>
        {props.series.map(({ label, values }, index) => {
          const latest = lastValue(values);
          return (
            // oxlint-disable-next-line react/no-array-index-key -- a series has no identity but its place (its colour)
            <li key={index}>
              {[label, rangeText(numbers, values), latest === undefined ? "" : numbers.format(latest)].join(", ")}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * A line chart of values over time (CPU, memory, temperature, network) with the lines labelled at their end instead of
 * a legend. Server-safe: only the hover and keyboard cursor is a client part. Every word comes from the props or `Intl`.
 */
export function TimeSeries(ownProps: TimeSeriesProps): ReactElement {
  const { className, label, times, series, domain, threshold, format, locale, timeZone, ...rest } = getDefaults(
    "TimeSeries",
    ownProps,
  );
  const scale =
    domain ??
    autoDomain(
      series.map(({ values }) => values),
      threshold,
    );
  // A threshold outside a fixed domain would sit on the edge at a false place: leave it out.
  const limit = threshold !== undefined && threshold >= scale[0] && threshold <= scale[1] ? threshold : undefined;
  const parts = {
    props: { label, times, series, domain: scale, locale, timeZone },
    numbers: new Intl.NumberFormat(locale, format),
  };
  return (
    <figure
      data-slot="time-series"
      aria-label={label}
      className={cn("@container grid grid-cols-[auto_1fr_auto] gap-x-1 gap-y-1 text-xs text-foreground", className)}
      {...rest}
    >
      <div
        aria-hidden="true"
        data-slot="time-series-y-axis"
        className="flex flex-col justify-between pe-1 text-muted-foreground tabular-nums"
      >
        <span>{parts.numbers.format(scale[1])}</span>
        <span>{parts.numbers.format(scale[0])}</span>
      </div>
      <div data-slot="time-series-plot" className={PLOT}>
        <TimeSeriesLines times={times} series={series} domain={scale} threshold={limit} />
        {limit === undefined ? null : (
          <span
            aria-hidden="true"
            data-slot="time-series-threshold"
            className="absolute -translate-y-full bg-background/80 px-1 text-muted-foreground tabular-nums"
            style={place(0, yPercent(limit, scale))}
          >
            {parts.numbers.format(limit)}
          </span>
        )}
        <TimeSeriesCursor
          label={label}
          times={times}
          series={series}
          domain={scale}
          format={format}
          locale={locale}
          timeZone={timeZone}
        />
      </div>
      <EndLabels {...parts} />
      <span />
      <TimeAxis {...parts} />
      <Summary {...parts} />
    </figure>
  );
}
