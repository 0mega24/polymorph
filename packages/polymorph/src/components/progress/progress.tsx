import { useMemo } from "react";
import type { ComponentProps, CSSProperties, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type ProgressProps = ComponentProps<"div"> & {
  /** Leave unset (or null) for indeterminate progress. */
  value?: number | null | undefined;
  /** Default 100. */
  max?: number;
  /** The text read out for the value. Default: the percentage, e.g. "30%". */
  getValueLabel?: (value: number, max: number) => string;
};

const percentLabel = (value: number, max: number): string => `${Math.round((value / max) * 100)}%`;

/** Give it a name: `aria-label` or `aria-labelledby`. Leave `value` unset (or null) for indeterminate progress. */
export function Progress(ownProps: ProgressProps): ReactElement {
  const { className, value, max = 100, getValueLabel = percentLabel, ...props } = getDefaults("Progress", ownProps);
  const known = typeof value === "number" && max > 0;
  const percent = known ? Math.min(100, Math.max(0, (value / max) * 100)) : null;
  let state = "indeterminate";
  if (known) {
    state = value >= max ? "complete" : "loading";
  }
  // Width rather than a translate, so the bar fills from the start edge in both LTR and RTL.
  const style = useMemo<CSSProperties | undefined>(
    () => (percent === null ? undefined : { width: `${percent}%` }),
    [percent],
  );
  return (
    <div
      data-slot="progress"
      data-state={state}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- <progress> cannot hold the styled indicator element
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={known ? value : undefined}
      aria-valuetext={known ? getValueLabel(value, max) : undefined}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className)}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        data-state={state}
        className="h-full rounded-full bg-primary transition-[width] data-[state=indeterminate]:w-full data-[state=indeterminate]:animate-pulse"
        style={style}
      />
    </div>
  );
}
