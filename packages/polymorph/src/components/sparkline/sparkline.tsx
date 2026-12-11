import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

const WIDTH = 120;
const HEIGHT = 30;
const PAD = 3;

export type SparklineProps = Omit<ComponentProps<"svg">, "points"> & {
  /** Values, oldest first. The last one is marked. */
  points: readonly number[];
  /** Accessible description. Without it the chart is hidden from assistive tech (put the numbers in text nearby). */
  label?: string;
};

function toCoordinates(points: readonly number[]): readonly (readonly [number, number])[] {
  const min = Math.min(...points);
  const span = Math.max(...points) - min;
  const step = points.length > 1 ? WIDTH / (points.length - 1) : 0;
  return points.map((value, index) => [
    Math.min(Math.max(index * step, PAD), WIDTH - PAD),
    span === 0 ? HEIGHT / 2 : HEIGHT - PAD - ((value - min) / span) * (HEIGHT - PAD * 2),
  ]);
}

/** A tiny trend line in the current text colour, with a dot on the last point. */
export function Sparkline(ownProps: SparklineProps): ReactElement {
  const { className, points, label, ...props } = getDefaults("Sparkline", ownProps);
  const coordinates = toCoordinates(points);
  const last = coordinates.at(-1);
  const accessible = label === undefined ? { "aria-hidden": true } : { role: "img", "aria-label": label };
  return (
    <svg
      data-slot="sparkline"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={cn("h-8 w-full max-w-60 text-foreground", className)}
      {...accessible}
      {...props}
    >
      <polyline
        points={coordinates.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.3}
        vectorEffect="non-scaling-stroke"
      />
      {last === undefined ? null : <circle cx={last[0]} cy={last[1]} r={2.5} fill="currentColor" />}
    </svg>
  );
}
