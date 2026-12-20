import { useId } from "react";
import type { ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { linePath, yPercent } from "./time-series-scale.ts";
import type { Domain } from "./time-series-scale.ts";
import { seriesStroke } from "./time-series.styles.ts";

export type LinesProps = {
  times: readonly number[];
  series: readonly { label: string; values: readonly (number | null)[] }[];
  domain: Domain;
  threshold: number | undefined;
};

// One stretched 100 x 100 space with non-scaling strokes: the lines fill any width and never get fat or thin.
// How far past the box the signal clip reaches, so the stroke is never cut at the edge.
const BLEED = 10;
const LINE = "fill-none [stroke-linecap:round] [stroke-linejoin:round]";

/** The drawing alone: it has no state, so it renders when the data changes and not when the cursor moves. */
export function TimeSeriesLines({ times, series, domain, threshold }: LinesProps): ReactElement {
  const clip = useId();
  const limit = threshold === undefined ? undefined : yPercent(threshold, domain);
  return (
    <svg
      data-slot="time-series-lines"
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full overflow-visible rtl:-scale-x-100"
    >
      {limit === undefined ? null : (
        <>
          <clipPath id={clip}>
            <rect x={-BLEED} y={-BLEED} width={100 + 2 * BLEED} height={limit + BLEED} />
          </clipPath>
          <line
            x1={0}
            x2={100}
            y1={limit}
            y2={limit}
            strokeDasharray="4 3"
            vectorEffect="non-scaling-stroke"
            className="stroke-muted-foreground"
          />
        </>
      )}
      {series.map(({ values }, index) => {
        const path = linePath(times, values, domain);
        return path === "" ? null : (
          // oxlint-disable-next-line react/no-array-index-key -- a series has no identity but its place (its colour)
          <g key={index}>
            <path
              data-slot="time-series-line"
              d={path}
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
              className={cn(LINE, seriesStroke(index))}
            />
            {limit === undefined ? null : (
              <path
                data-slot="time-series-line-signal"
                d={path}
                strokeWidth={3}
                clipPath={`url(#${clip})`}
                vectorEffect="non-scaling-stroke"
                className={cn(LINE, "stroke-signal")}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
