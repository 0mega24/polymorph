import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";
import { coverBase, coverDefaults } from "./cover.styles.ts";
import type { coverVariants } from "./cover.styles.ts";

export type CoverProps = ComponentProps<"div"> &
  VariantProps<typeof coverVariants> & {
    /** Render the child element with cover styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** At least one small-viewport tall, with its principal element centred vertically. Server-component safe. */
export function Cover({ className, gap, asChild = false, ...props }: CoverProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return <Comp data-slot="cover" className={cn(coverBase, gapScale[gap ?? coverDefaults.gap], className)} {...props} />;
}

export type CoverCenterProps = ComponentProps<"div"> & {
  /** Render the child element (e.g. `<h1>`) as the centred element instead of a `<div>`. */
  asChild?: boolean;
};

/** The element a Cover centres; siblings before and after it sit at the top and bottom. */
export function CoverCenter({ className, asChild = false, ...props }: CoverCenterProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return <Comp data-slot="cover-center" className={cn("my-auto", className)} {...props} />;
}
