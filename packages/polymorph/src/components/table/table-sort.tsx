import type { ComponentProps, ReactElement } from "react";

import { chevronDownGlyph } from "../../icons/builtin/chevron-down.tsx";
import { chevronUpGlyph } from "../../icons/builtin/chevron-up.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { buttonVariants } from "../button/button.styles.ts";
import { TableHead } from "./table.tsx";

type Direction = "ascending" | "descending";

export type TableSortHeadProps = ComponentProps<"th"> & {
  /** The order of this column now; leave it out when the table is sorted by another column. */
  sort?: Direction | undefined;
  /** The URL that sorts by this column in each direction: the server sorts, the page keeps no state. */
  hrefs: Record<Direction, string>;
  /** Screen-reader names of the two links, e.g. "Sort by name, A to Z". */
  labels: Record<Direction, string>;
};

// The direction that is on now is in the text colour, the other one is muted.
const LINK = "size-6 p-0 text-muted-foreground aria-[current=true]:text-foreground";

/** A column header with one link for each sort direction. The sorted column gets `aria-sort`. */
export function TableSortHead(ownProps: TableSortHeadProps): ReactElement {
  const { className, children, sort, hrefs, labels, ...props } = getDefaults("TableSortHead", ownProps);
  const link = (direction: Direction, glyph: ReactElement): ReactElement => (
    <a
      href={hrefs[direction]}
      aria-label={labels[direction]}
      aria-current={sort === direction ? "true" : undefined}
      className={buttonVariants({ variant: "ghost", className: LINK })}
    >
      {glyph}
    </a>
  );
  return (
    <TableHead data-slot="table-sort-head" aria-sort={sort} className={cn("pe-0", className)} {...props}>
      <span className="inline-flex items-center gap-1">
        {children}
        {link("ascending", <Glyph name="chevron-up">{chevronUpGlyph}</Glyph>)}
        {link("descending", <Glyph name="chevron-down">{chevronDownGlyph}</Glyph>)}
      </span>
    </TableHead>
  );
}
