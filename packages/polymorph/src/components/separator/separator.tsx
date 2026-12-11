import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type SeparatorProps = ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  /** Default `true`: hidden from assistive technology. `false` exposes it as a separator. */
  decorative?: boolean;
};

/** A thin rule between content. Decorative by default; pass `decorative={false}` for a semantic separator. */
export function Separator(ownProps: SeparatorProps): ReactElement {
  const { className, orientation = "horizontal", decorative = true, ...props } = getDefaults("Separator", ownProps);
  return (
    <div
      data-slot="separator"
      data-orientation={orientation}
      role={decorative ? "none" : "separator"}
      // A separator is horizontal unless it says otherwise.
      aria-orientation={!decorative && orientation === "vertical" ? "vertical" : undefined}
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
