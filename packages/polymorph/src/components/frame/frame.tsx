import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { frameBase, frameDefaults, frameRatio } from "./frame.styles.ts";
import type { frameVariants } from "./frame.styles.ts";

export type FrameProps = ComponentProps<"div"> &
  VariantProps<typeof frameVariants> & {
    /** Render the child element (e.g. `<figure>`) with frame styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** A fixed-ratio box that crops its media (`img`, `video`) to fill. Server-component safe. */
export function Frame({ className, ratio, asChild = false, ...props }: FrameProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp data-slot="frame" className={cn(frameBase, frameRatio[ratio ?? frameDefaults.ratio], className)} {...props} />
  );
}
