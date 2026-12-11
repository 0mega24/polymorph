import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { centerBase, centerDefaults, centerGutters, centerMeasure } from "./center.styles.ts";
import type { centerVariants } from "./center.styles.ts";

export type CenterProps = ComponentProps<"div"> &
  VariantProps<typeof centerVariants> & {
    /** Render the child element (e.g. `<main>`) with center styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** Centres a column with inline gutters and a maximum measure. Server-component safe. */
export function Center({ className, measure, gutters, asChild = false, ...props }: CenterProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="center"
      className={cn(
        centerBase,
        centerMeasure[measure ?? centerDefaults.measure],
        (gutters ?? centerDefaults.gutters) && centerGutters,
        className,
      )}
      {...props}
    />
  );
}
