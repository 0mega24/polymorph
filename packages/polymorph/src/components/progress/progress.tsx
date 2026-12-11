"use client";

import { Progress as ProgressPrimitive } from "radix-ui";
import { useMemo } from "react";
import type { ComponentProps, CSSProperties, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

/** Give it a name: `aria-label` or `aria-labelledby`. Leave `value` unset (or null) for indeterminate progress. */
export function Progress(ownProps: ComponentProps<typeof ProgressPrimitive.Root>): ReactElement {
  const { className, value, max = 100, ...props } = useDefaults("Progress", ownProps);
  const percent = typeof value === "number" && max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : null;
  // Width rather than a translate, so the bar fills from the start edge in both LTR and RTL.
  const style = useMemo<CSSProperties | undefined>(
    () => (percent === null ? undefined : { width: `${percent}%` }),
    [percent],
  );
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-primary/20", className)}
      value={value}
      max={max}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="h-full rounded-full bg-primary transition-[width] data-[state=indeterminate]:w-full data-[state=indeterminate]:animate-pulse"
        style={style}
      />
    </ProgressPrimitive.Root>
  );
}
