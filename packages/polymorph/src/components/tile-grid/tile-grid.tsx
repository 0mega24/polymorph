import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { gridBase, gridGap, gridMin } from "../grid/grid.styles.ts";
import type { gridVariants } from "../grid/grid.styles.ts";

export type TileGridProps = ComponentProps<"div"> &
  Pick<VariantProps<typeof gridVariants>, "min"> & {
    /**
     * At most this many columns, in place of as many as fit. A tile never gets narrower than `min`, so a narrow
     * container has fewer columns, down to one.
     */
    // oxlint-disable-next-line no-magic-numbers -- the supported column counts
    columns?: 2 | 3 | 4;
  };

// The smallest tile is a full share of the row, so no more than that many fit. It needs no container query, which
// would silently give one column when no parent is a container.
const COLUMNS = {
  2: "grid-cols-[repeat(auto-fill,minmax(min(100%,max(var(--grid-min),calc((100%-var(--pm-gutter,1rem))/2))),1fr))]",
  3: "grid-cols-[repeat(auto-fill,minmax(min(100%,max(var(--grid-min),calc((100%-2*var(--pm-gutter,1rem))/3))),1fr))]",
  4: "grid-cols-[repeat(auto-fill,minmax(min(100%,max(var(--grid-min),calc((100%-3*var(--pm-gutter,1rem))/4))),1fr))]",
} as const;

/** Cards (or any tiles) in a grid whose gap is the preset's gutter: as many as fit at `min`, or at most `columns`. Server-component safe. */
export function TileGrid({ className, min = "sm", columns, ...props }: TileGridProps): ReactElement {
  return (
    <div
      data-slot="tile-grid"
      className={cn(gridBase, gridMin[min], gridGap.gutter, columns === undefined ? "" : COLUMNS[columns], className)}
      {...props}
    />
  );
}
