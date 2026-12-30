import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { clampValue, meterRegion } from "./radial-meter-region.ts";
import { regionStroke } from "./radial-meter.styles.ts";

export type RadialMeterProps = Omit<ComponentProps<"div">, "children"> & {
  value: number;
  /** Default 0. */
  min?: number;
  /** Default 1. */
  max?: number;
  /** Same as `<Meter>`: the edges of the optimum region. Not optimum draws the arc in `signal`. */
  low?: number;
  high?: number;
  optimum?: number;
  /** `ring` is a full circle from 12 o'clock; `gauge` is a 270 degree arc open at the bottom. */
  variant?: "ring" | "gauge";
  /** The text in the centre, also the spoken value. Required: colour and arc alone are not enough. */
  children: string;
};

// Motion 0 (or reduced motion, see theme-core.css) makes the change instant.
const TRANSITION = "transition-[stroke-dasharray] duration-[calc(500ms*var(--pm-motion,1))] ease-out";

// Share of the circle (pathLength 100) that is drawn, and where it starts (degrees, 0 is 3 o'clock).
const GEOMETRY = { ring: { sweep: 100, rotate: -90 }, gauge: { sweep: 75, rotate: 135 } } as const;

type ArcProps = { slot: string; rotate: number; dash: string; className: string };

// Butt caps on purpose: a round cap would draw past the value.
function Arc({ slot, rotate, dash, className }: ArcProps): ReactElement {
  return (
    <circle
      data-slot={slot}
      cx={50}
      cy={50}
      r={46}
      pathLength={100}
      fill="none"
      strokeWidth={8}
      strokeLinecap="butt"
      transform={`rotate(${rotate} 50 50)`}
      className={className}
      // oxlint-disable-next-line react-perf/jsx-no-new-object-as-prop -- a style, not an attribute, so the CSS transition runs
      style={{ strokeDasharray: dash }}
    />
  );
}

/**
 * A radial gauge for one value in a range: CPU, disk or memory on a dashboard. Server-component safe.
 * Give it a name with `aria-label` or `aria-labelledby`. The stroke is fixed at 8 of 100 (the component
 * template has no stroke token), so the ring grows with its container, not its thickness.
 */
export function RadialMeter(ownProps: RadialMeterProps): ReactElement {
  const {
    className,
    value,
    min = 0,
    max: ownMax = 1,
    low,
    high,
    optimum,
    variant = "ring",
    children,
    ...props
  } = getDefaults("RadialMeter", ownProps);
  // A max below min counts as min, as in the HTML <meter>.
  const max = Math.max(min, ownMax);
  // A missing reading (NaN) would make an invalid dash, and the browser would draw the full ring.
  const clamped = clampValue(Number.isFinite(value) ? value : min, min, max);
  const region = meterRegion(clamped, { min, max, low, high, optimum });
  const { sweep, rotate } = GEOMETRY[variant];
  const span = max - min;
  const ratio = span === 0 ? 0 : (clamped - min) / span;

  return (
    <div
      data-slot="radial-meter"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a <meter> cannot hold the SVG and the centre text
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuetext={children}
      data-state={region}
      data-variant={variant}
      className={cn("@container", className)}
      {...props}
    >
      <div className="relative mx-auto aspect-square w-full max-w-28 @xs:max-w-36 @md:max-w-44 @3xl:max-w-56 @7xl:max-w-80">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full rtl:-scale-x-100">
          <Arc slot="radial-meter-track" rotate={rotate} dash={`${sweep} 100`} className="stroke-primary/20" />
          <Arc
            slot="radial-meter-value"
            rotate={rotate}
            dash={`${sweep * ratio} 100`}
            className={cn(regionStroke[region], TRANSITION)}
          />
        </svg>
        <span
          data-slot="radial-meter-label"
          className="absolute inset-[21%] flex items-center justify-center text-center font-numeral text-sm [overflow-wrap:anywhere] tabular-nums @xs:text-base @md:text-xl @3xl:text-3xl @7xl:text-5xl"
        >
          <span className="line-clamp-3">{children}</span>
        </span>
      </div>
    </div>
  );
}
