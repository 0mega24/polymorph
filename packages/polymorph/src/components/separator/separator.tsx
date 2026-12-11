"use client";

import { Separator as SeparatorPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type SeparatorProps = ComponentProps<typeof SeparatorPrimitive.Root>;

/** A thin rule between content. Decorative by default; pass `decorative={false}` for a semantic separator. */
export function Separator(ownProps: SeparatorProps): ReactElement {
  const { className, orientation = "horizontal", decorative = true, ...props } = useDefaults("Separator", ownProps);
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border",
        "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
        // Stretches to the height of a flex row; set a height (e.g. h-4) when used elsewhere.
        "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className,
      )}
      {...props}
    />
  );
}
