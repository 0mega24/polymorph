import type { CSSProperties, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { isValue } from "../time-series/time-series-scale.ts";
import { place, seriesFill } from "../time-series/time-series.styles.ts";

// Narrow charts keep every second label of a long row, so the labels never touch.
const MANY = 6;
const HALF = 0.5;
const END_LABELS = "relative w-28 @md:w-36 @3xl:w-44";

/** The label is as wide as its band and centred on it. */
const bandStyle = (index: number, band: number): CSSProperties => ({
  ...place((index + HALF) * band),
  width: `${band}%`,
});

type Named = { name: string };

/**
 * The tick labels from the bottom up. The ticks span the scale evenly, so the flow places them with no maths; the
 * column reaches half a line (`-my-2`, text-xs) past the plot, so each label is centred on its value.
 */
export function YAxis({ ticks, numbers }: { ticks: readonly number[]; numbers: Intl.NumberFormat }): ReactElement {
  return (
    <div
      aria-hidden="true"
      data-slot="bar-chart-y-axis"
      className="-my-2 flex flex-col-reverse justify-between pe-1 text-muted-foreground tabular-nums"
    >
      {ticks.map((tick) => (
        <span key={tick}>{numbers.format(tick)}</span>
      ))}
    </div>
  );
}

export function CategoryAxis({ categories }: { categories: readonly string[] }): ReactElement {
  const band = 100 / categories.length;
  return (
    <div aria-hidden="true" data-slot="bar-chart-x-axis" className="relative h-4 text-muted-foreground">
      {categories.map((category, index) => (
        <span
          // oxlint-disable-next-line react/no-array-index-key -- a category has no identity but its place
          key={index}
          data-slot="bar-chart-category"
          title={category}
          className={cn(
            "absolute -translate-x-1/2 truncate text-center whitespace-nowrap rtl:translate-x-1/2",
            categories.length > MANY && index % 2 === 1 && "hidden @3xl:block",
          )}
          style={bandStyle(index, band)}
        >
          {category}
        </span>
      ))}
    </div>
  );
}

/** One label for each series at the height of its bar in the last category; `tops` is already spread. */
export function EndLabels({ series, tops }: { series: readonly Named[]; tops: readonly number[] }): ReactElement {
  return (
    <ul aria-hidden="true" data-slot="bar-chart-end-labels" className={END_LABELS}>
      {series.map(({ name }, index) => (
        <li
          // oxlint-disable-next-line react/no-array-index-key -- a series has no identity but its place (its colour)
          key={index}
          data-slot="bar-chart-end-label"
          title={name}
          className="absolute inset-x-0 flex -translate-y-1/2 items-center gap-1 ps-1"
          style={place(0, tops[index] ?? 0)}
        >
          <span className={cn("size-2 shrink-0", seriesFill(index))} />
          <span className="min-w-0 truncate">{name}</span>
        </li>
      ))}
    </ul>
  );
}

type TableProps = {
  label: string;
  categories: readonly string[];
  series: readonly (Named & { values: readonly (number | null)[] })[];
  numbers: Intl.NumberFormat;
  noData: string;
};

/** The numbers for assistive tech: the picture hides its children, so this sits beside it. */
export function DataTable({ label, categories, series, numbers, noData }: TableProps): ReactElement {
  return (
    <div data-slot="bar-chart-summary" className="sr-only">
      <table data-slot="bar-chart-table">
        <caption>{label}</caption>
        <thead>
          <tr>
            {/* oxlint-disable-next-line jsx-a11y/control-has-associated-label -- the corner cell has no word */}
            <td />
            {series.map(({ name }, index) => (
              // oxlint-disable-next-line react/no-array-index-key -- two series may share a name
              <th key={index} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {categories.map((category, row) => (
            // oxlint-disable-next-line react/no-array-index-key -- two categories may share a name
            <tr key={row}>
              <th scope="row">{category}</th>
              {series.map(({ values }, index) => {
                const value = values[row];
                // oxlint-disable-next-line react/no-array-index-key -- a series has no identity but its place
                return <td key={index}>{isValue(value) ? numbers.format(value) : noData}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
