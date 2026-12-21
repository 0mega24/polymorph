import type { ReactElement } from "react";

import { aboveLimit } from "./bar-chart-scale.ts";
import type { Column, Rect } from "./bar-chart-scale.ts";
import { seriesFillClass } from "./bar-chart.styles.ts";

export type BarsProps = {
  columns: readonly Column[];
  /** The threshold as y percent. */
  limit: number | undefined;
};

// How far the cap reaches past the bar on each side, as a share of the bar width.
const CAP_OVERHANG = 0.15;

// `series` is not an SVG attribute.
const box = ({ x, y, width, height }: Rect) => ({ x, y, width, height });

/** The drawing alone, in one stretched 100 x 100 space with non-scaling lines. It has no state and no hooks. */
export function BarChartBars({ columns, limit }: BarsProps): ReactElement {
  return (
    <svg
      data-slot="bar-chart-bars"
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full overflow-visible rtl:-scale-x-100"
    >
      {columns.map((column) => {
        const reach = column.width * CAP_OVERHANG;
        return (
          <g key={column.x}>
            {column.rects.map((rect) => {
              const signal = limit === undefined ? undefined : aboveLimit(rect, limit);
              return (
                <g key={rect.series}>
                  <rect data-slot="bar-chart-bar" {...box(rect)} className={seriesFillClass(rect.series)} />
                  {signal === undefined ? null : (
                    <rect data-slot="bar-chart-bar-signal" {...box(signal)} className="fill-signal" />
                  )}
                </g>
              );
            })}
            {limit === undefined || column.top >= limit ? null : (
              // The cap says "over the limit" without colour.
              <line
                data-slot="bar-chart-cap"
                x1={column.x - reach}
                x2={column.x + column.width + reach}
                y1={column.top}
                y2={column.top}
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                className="stroke-foreground"
              />
            )}
          </g>
        );
      })}
      {limit === undefined ? null : (
        <line
          data-slot="bar-chart-threshold-line"
          x1={0}
          x2={100}
          y1={limit}
          y2={limit}
          strokeDasharray="4 3"
          vectorEffect="non-scaling-stroke"
          className="stroke-muted-foreground"
        />
      )}
    </svg>
  );
}
