import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { spreadLabels, yPercent } from "../time-series/time-series-scale.ts";
import { place } from "../time-series/time-series.styles.ts";
import { BarChartBars } from "./bar-chart-bars.tsx";
import { CategoryAxis, DataTable, EndLabels, YAxis } from "./bar-chart-parts.tsx";
import { barScale, endPositions, groupedColumns, stackedColumns } from "./bar-chart-scale.ts";

export type BarChartSeries = {
  /** The name at the bar end and in the table. */
  name: string;
  /** One value for each category; `null` (or `NaN`) is a missing bar. */
  values: readonly (number | null)[];
};

export type BarChartProps = Omit<ComponentProps<"figure">, "children"> & {
  /** The name of the chart for assistive tech: the label of the image and the caption of the table. */
  label: string;
  /** One label under each group of bars. */
  categories: readonly string[];
  /** Up to five series have their own colour (`chart-1` to `chart-5`); more repeat them. */
  series: readonly BarChartSeries[];
  /** Stack the series in one bar for each category. Default: bars side by side. */
  stacked?: boolean;
  /** A fixed value scale; it is rounded out to round ticks. Default: from 0 to the highest bar (and the threshold). */
  domain?: readonly [number, number];
  /**
   * A dashed hairline at this value. The part of a bar above it is drawn in `signal`, and each bar (or stack) that
   * reaches over it gets a short bar across its top, so the mark does not rely on colour. A value outside the scale
   * is left out.
   */
  threshold?: number;
  /** The unit, for example `{ style: "percent" }` or `{ style: "unit", unit: "celsius" }`. */
  format?: Intl.NumberFormatOptions;
  /** BCP 47 locale for numbers. Default: the runtime's locale. Set it when server and browser differ. */
  locale?: string;
  /** The word for a missing value in the table. Default: English. */
  noData?: string;
};

// Height by container width, so a narrow column gets a compact chart.
const PLOT = "relative min-w-0 h-36 @md:h-48 @3xl:h-64 @7xl:h-96";
// A label is about 16px tall; this share of the plot height keeps neighbours apart down to 150px.
const LABEL_GAP = 12;
const ENGLISH_NO_DATA = "no data";

/**
 * A bar chart of values by category (requests by day, usage by team), grouped or stacked, with the series named at the
 * end of the last bar instead of a legend. Server-safe: no state, no hooks. Values are 0 or more; negative values are
 * not supported. Every word comes from the props or `Intl`.
 */
export function BarChart(ownProps: BarChartProps): ReactElement {
  const {
    className,
    label,
    categories,
    series,
    stacked = false,
    domain,
    threshold,
    format,
    locale,
    noData = ENGLISH_NO_DATA,
    ...rest
  } = getDefaults("BarChart", ownProps);
  const rows = series.map(({ values }) => values);
  const { ticks, scale, limit } = barScale(rows, stacked, { domain, threshold });
  const columns = (stacked ? stackedColumns : groupedColumns)(rows, categories.length, scale);
  const numbers = new Intl.NumberFormat(locale, format);
  return (
    <figure data-slot="bar-chart" className={cn("@container text-xs text-foreground", className)} {...rest}>
      {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a grid of parts, not one <img> */}
      <div role="img" aria-label={label} className="grid grid-cols-[auto_1fr_auto] gap-x-1 gap-y-1 pt-2">
        <YAxis ticks={ticks} numbers={numbers} />
        <div data-slot="bar-chart-plot" className={PLOT}>
          <BarChartBars columns={columns} limit={limit === undefined ? undefined : yPercent(limit, scale)} />
          {limit === undefined ? null : (
            <span
              aria-hidden="true"
              data-slot="bar-chart-threshold"
              className="absolute -translate-y-full bg-background/80 px-1 text-muted-foreground tabular-nums"
              style={place(0, yPercent(limit, scale))}
            >
              {numbers.format(limit)}
            </span>
          )}
        </div>
        {/* One series has no labels, but the grid still needs its third cell. */}
        {series.length > 1 ? (
          <EndLabels series={series} tops={spreadLabels(endPositions(rows, stacked, scale), LABEL_GAP)} />
        ) : (
          <span />
        )}
        <span />
        <CategoryAxis categories={categories} />
      </div>
      <DataTable label={label} categories={categories} series={series} numbers={numbers} noData={noData} />
    </figure>
  );
}
