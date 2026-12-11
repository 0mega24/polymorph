import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";
import { reelBase, reelDefaults, reelItemWidth } from "./reel.styles.ts";
import type { reelVariants } from "./reel.styles.ts";

export type ReelProps = ComponentProps<"div"> &
  VariantProps<typeof reelVariants> & {
    /** Render the child element (e.g. a `<ul>`) with reel styling instead of a `<div>`. */
    asChild?: boolean;
  };

/**
 * A horizontal row that scrolls and snaps instead of wrapping. Focusable so keyboard users can scroll it;
 * when it holds meaningful content, make it a labelled region (`asChild` with `<section aria-label>`). Server-component safe.
 */
export function Reel({ className, itemWidth, gap, asChild = false, tabIndex = 0, ...props }: ReelProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="reel"
      tabIndex={tabIndex}
      className={cn(reelBase, itemWidth && reelItemWidth[itemWidth], gapScale[gap ?? reelDefaults.gap], className)}
      {...props}
    />
  );
}
