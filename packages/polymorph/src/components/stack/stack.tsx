import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gapScale } from "./gap.styles.ts";
import { stackBase, stackDefaults } from "./stack.styles.ts";
import type { stackVariants } from "./stack.styles.ts";

export type StackProps = ComponentProps<"div"> &
  VariantProps<typeof stackVariants> & {
    /** Render the child element with stack styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** Vertical flow with even spacing between children. Server-component safe. */
export function Stack({ className, gap, asChild = false, ...props }: StackProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return <Comp data-slot="stack" className={cn(stackBase, gapScale[gap ?? stackDefaults.gap], className)} {...props} />;
}
