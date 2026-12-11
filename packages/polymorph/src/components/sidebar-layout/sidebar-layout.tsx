import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";
import {
  sidebarLayoutBase,
  sidebarLayoutDefaults,
  sidebarLayoutSide,
  sidebarLayoutWidth,
} from "./sidebar-layout.styles.ts";
import type { sidebarLayoutVariants } from "./sidebar-layout.styles.ts";

export type SidebarLayoutProps = ComponentProps<"div"> &
  VariantProps<typeof sidebarLayoutVariants> & {
    /** Render the child element with sidebar-layout styling instead of a `<div>`. */
    asChild?: boolean;
  };

/**
 * Two children: a sidebar (first for `side="start"`, last for `side="end"`) and the content.
 * Side by side while the content keeps at least half the width, stacked otherwise. Server-component safe.
 */
export function SidebarLayout({
  className,
  side,
  width,
  gap,
  asChild = false,
  ...props
}: SidebarLayoutProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="sidebar-layout"
      className={cn(
        sidebarLayoutBase,
        sidebarLayoutSide[side ?? sidebarLayoutDefaults.side],
        sidebarLayoutWidth[width ?? sidebarLayoutDefaults.width],
        gapScale[gap ?? sidebarLayoutDefaults.gap],
        className,
      )}
      {...props}
    />
  );
}
