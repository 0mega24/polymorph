import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type SkeletonProps = ComponentProps<"div"> & {
  /**
   * `loading` (default) is a pulsing placeholder for content that has not arrived. `stale` shows its children (the
   * last value) dimmed, with no pulse. Stale only dims: pair it with a word, because colour is never the only signal.
   */
  variant?: "loading" | "stale";
};

/** A placeholder for content that is loading or stale. Size it with classes (e.g. `h-4 w-48`). */
export function Skeleton(ownProps: SkeletonProps): ReactElement {
  const { className, variant = "loading", ...props } = getDefaults("Skeleton", ownProps);
  return (
    <div
      data-slot="skeleton"
      data-variant={variant}
      className={cn(variant === "stale" ? "text-muted-foreground" : "animate-pulse rounded-md bg-accent", className)}
      {...props}
    />
  );
}
