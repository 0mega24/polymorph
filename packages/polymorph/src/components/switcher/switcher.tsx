import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";
import { switcherBase, switcherDefaults, switcherThreshold } from "./switcher.styles.ts";
import type { switcherVariants } from "./switcher.styles.ts";

export type SwitcherProps = ComponentProps<"div"> &
  VariantProps<typeof switcherVariants> & {
    /** Render the child element with switcher styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** Children side by side when its own width is above `threshold`, stacked below it. Server-component safe. */
export function Switcher({ className, threshold, gap, asChild = false, ...props }: SwitcherProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="switcher"
      className={cn(
        switcherBase,
        switcherThreshold[threshold ?? switcherDefaults.threshold],
        gapScale[gap ?? switcherDefaults.gap],
        className,
      )}
      {...props}
    />
  );
}
