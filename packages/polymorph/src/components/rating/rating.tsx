import { useMemo } from "react";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type RatingProps = Omit<ComponentProps<"span">, "children"> & {
  /** The score, from 0 to `max`; fractions fill part of a star. */
  value: number;
  max?: number;
  /** Accessible text, e.g. "4.8 out of 5 stars". */
  label: string;
  /** The filled colour. `current` (default) takes the text colour around the stars. */
  tone?: "current" | "primary" | "brand" | "signal";
};

const TONES = { current: "", primary: "text-primary", brand: "text-brand", signal: "text-signal" } as const;

function Stars({ count, faint = false }: { count: number; faint?: boolean }): ReactElement {
  return (
    <span className={cn("flex w-max", faint && "opacity-25")} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <svg key={index} viewBox="0 0 24 24" fill="currentColor" className="size-[1em] shrink-0">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3-6.2 3.3L8 14.2 3 9.3l6.9-1z" />
        </svg>
      ))}
    </span>
  );
}

/** Read-only stars. */
export function Rating(ownProps: RatingProps): ReactElement {
  const { className, value, max = 5, label, tone = "current", ...props } = getDefaults("Rating", ownProps);
  const filled = max > 0 ? Math.min(Math.max(value / max, 0), 1) * 100 : 0;
  const fillStyle = useMemo(() => ({ width: `${filled}%` }), [filled]);
  return (
    <span
      data-slot="rating"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the stars are inline SVG layers; no single <img> exists
      role="img"
      aria-label={label}
      className={cn("relative inline-flex text-base", TONES[tone], className)}
      {...props}
    >
      <Stars count={max} faint />
      <span data-slot="rating-filled" className="absolute inset-y-0 start-0 overflow-hidden" style={fillStyle}>
        <Stars count={max} />
      </span>
    </span>
  );
}
