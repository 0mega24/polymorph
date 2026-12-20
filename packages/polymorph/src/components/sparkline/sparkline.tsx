import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { HEIGHT, WIDTH, sparklineShapes } from "./sparkline-geometry.ts";
import type { Point } from "./sparkline-geometry.ts";
import { sparklineBase, sparklineDefaults, sparklineTone } from "./sparkline.styles.ts";

export type SparklineProps = Omit<ComponentProps<"svg">, "points"> & {
  /** Values, oldest first. `null` is a missed sample: the line breaks there. The last one is marked unless it is `null`. */
  points: readonly (number | null)[];
  /** Fixed `[min, max]` for the vertical scale, so the same value always sits at the same height. Values outside are clamped. Without it the scale fits `points` and `band`. */
  domain?: readonly [number, number];
  /** A `[min, max]` per index of `points` (or `null`), drawn as a soft area behind the line. */
  band?: readonly (readonly [number, number] | null)[];
  /** A value to mark with a faint hairline. The parts of the line above it are drawn again in the `signal` colour. */
  threshold?: number;
  /** Text colour of the line. Pair a colour with a word nearby: colour is never the only signal. */
  tone?: keyof typeof sparklineTone;
  /** Accessible description. Without it the chart is hidden from assistive tech (put the numbers in text nearby). */
  label?: string;
};

const join = (run: readonly Point[]): string => run.map(([x, y]) => `${x},${y}`).join(" ");

/** A tiny trend line in the current text colour, with a dot on the last point. Server-component safe. */
export function Sparkline(ownProps: SparklineProps): ReactElement {
  const { className, points, label, domain, band, threshold, tone, ...props } = getDefaults("Sparkline", ownProps);
  const shape = sparklineShapes({ points, band, domain, threshold });
  const accessible = label === undefined ? { "aria-hidden": true } : { role: "img", "aria-label": label };
  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    vectorEffect: "non-scaling-stroke",
  } as const;
  return (
    <svg
      data-slot="sparkline"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={cn(sparklineBase, sparklineTone[tone ?? sparklineDefaults.tone], className)}
      {...accessible}
      {...props}
    >
      {shape.bands.map((run) => (
        <polygon key={join(run)} points={join(run)} fill="currentColor" fillOpacity={0.15} />
      ))}
      {shape.thresholdY === undefined ? null : (
        <line
          x1={0}
          x2={WIDTH}
          y1={shape.thresholdY}
          y2={shape.thresholdY}
          stroke="currentColor"
          strokeOpacity={0.4}
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
        />
      )}
      {shape.lines.map((run) => (
        <polyline key={join(run)} points={join(run)} {...stroke} />
      ))}
      {shape.above.map((run) => (
        <polyline key={join(run)} points={join(run)} className="text-signal" {...stroke} />
      ))}
      {shape.dots.map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={1.3} fill="currentColor" />
      ))}
      {shape.last === undefined ? null : (
        <circle
          cx={shape.last[0]}
          cy={shape.last[1]}
          r={2.5}
          fill="currentColor"
          className={shape.lastAbove ? "text-signal" : undefined}
        />
      )}
    </svg>
  );
}
