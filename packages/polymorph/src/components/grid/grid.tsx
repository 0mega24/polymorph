import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gridBase, gridDefaults, gridGap, gridMin } from "./grid.styles.ts";
import type { gridVariants } from "./grid.styles.ts";

export type GridProps = ComponentProps<"div"> &
  VariantProps<typeof gridVariants> & {
    /** Render the child element (e.g. a `<ul>`) with grid styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** Auto-fitting columns no narrower than `min`: one on phones, more as the space grows. Server-component safe. */
export function Grid({ className, min, gap, asChild = false, ...props }: GridProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="grid"
      className={cn(gridBase, gridMin[min ?? gridDefaults.min], gridGap[gap ?? gridDefaults.gap], className)}
      {...props}
    />
  );
}
