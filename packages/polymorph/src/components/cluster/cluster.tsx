import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";
import { clusterAlign, clusterBase, clusterDefaults, clusterJustify } from "./cluster.styles.ts";
import type { clusterVariants } from "./cluster.styles.ts";

export type ClusterProps = ComponentProps<"div"> &
  VariantProps<typeof clusterVariants> & {
    /** Render the child element (e.g. a `<ul>`) with cluster styling instead of a `<div>`. */
    asChild?: boolean;
  };

/** An inline row that wraps onto new lines when it runs out of room. Server-component safe. */
export function Cluster({ className, gap, justify, align, asChild = false, ...props }: ClusterProps): ReactElement {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="cluster"
      className={cn(
        clusterBase,
        gapScale[gap ?? clusterDefaults.gap],
        justify && clusterJustify[justify],
        clusterAlign[align ?? clusterDefaults.align],
        className,
      )}
      {...props}
    />
  );
}
