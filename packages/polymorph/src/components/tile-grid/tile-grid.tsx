import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { gridBase, gridGap, gridMin } from "../grid/grid.styles.ts";
import type { gridVariants } from "../grid/grid.styles.ts";

export type TileGridProps = ComponentProps<"div"> &
  Pick<VariantProps<typeof gridVariants>, "min"> & {
    /**
     * A fixed column count by container width instead of auto-fitting: one column when narrow, two from the
     * `medium` container size, and this many from `expanded`. Overrides `min`.
     */
    // oxlint-disable-next-line no-magic-numbers -- the supported column counts
    columns?: 2 | 3 | 4;
  };

const COLUMNS = {
  2: "grid-cols-1 @medium:grid-cols-2",
  3: "grid-cols-1 @medium:grid-cols-2 @expanded:grid-cols-3",
  4: "grid-cols-1 @medium:grid-cols-2 @expanded:grid-cols-4",
} as const;

/** Cards (or any tiles) in a grid whose gap is the preset's gutter: auto-fitting by `min`, or `columns` by container width. Server-component safe. */
export function TileGrid({ className, min = "sm", columns, ...props }: TileGridProps): ReactElement {
  return (
    <div
      data-slot="tile-grid"
      className={cn(gridBase, gridMin[min], gridGap.gutter, columns === undefined ? "" : COLUMNS[columns], className)}
      {...props}
    />
  );
}
