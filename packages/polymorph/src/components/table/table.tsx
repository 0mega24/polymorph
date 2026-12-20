import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type TableProps = ComponentProps<"table"> & {
  /** Accessible name of the scroll container (a focusable region), e.g. "Invoices". */
  scrollLabel: string;
  /** Keep the first column in view while the rest of the table scrolls sideways. */
  stickyFirstColumn?: boolean;
  /** Keep the header row in view while the rows scroll; the table is then at most 70% of the screen high. */
  stickyHeader?: boolean;
  /** Row density: `sm` is a compact table for monitoring lists. */
  size?: "sm" | "md";
};

// Descendant selectors beat the cells' own padding (also on touch), so TableHead and TableCell stay unchanged.
const SIZE_SM = "[&_th]:h-8 [&_td]:py-1";

// Sticky cells need an opaque background, so they repeat the row's hover, selected and footer colours themselves.
const STICKY_FIRST_COLUMN = [
  "[&_:is(th,td):first-child]:sticky [&_:is(th,td):first-child]:start-0 [&_:is(th,td):first-child]:z-10",
  "[&_:is(th,td):first-child]:bg-background",
  "[&_tfoot_:is(th,td):first-child]:bg-[color-mix(in_oklch,var(--muted)_50%,var(--background))]",
  "[&_tr:hover>:first-child]:bg-[color-mix(in_oklch,var(--muted)_50%,var(--background))]",
  "[&_tr[data-state=selected]>:first-child]:bg-muted",
  "[&_:is(th,td):first-child]:after:absolute [&_:is(th,td):first-child]:after:inset-y-0 [&_:is(th,td):first-child]:after:end-0",
  "[&_:is(th,td):first-child]:after:w-px [&_:is(th,td):first-child]:after:bg-border [&_:is(th,td):first-child]:after:content-['']",
];

// The whole thead sticks, so it is one layer above the rows and above a sticky first column. The container
// already scrolls vertically: overflow-x auto makes overflow-y auto too.
const STICKY_HEADER = "max-h-[70svh] [&_thead]:sticky [&_thead]:top-0 [&_thead]:z-20 [&_thead]:bg-background";

/**
 * The table scrolls sideways inside its own container, so wide tables never push the page wider than the screen.
 * The container is a focusable region named by `scrollLabel`, so keyboard users can scroll it and hear what it is.
 */
export function Table(ownProps: TableProps): ReactElement {
  const {
    className,
    scrollLabel,
    stickyFirstColumn = false,
    stickyHeader = false,
    size = "md",
    ...props
  } = getDefaults("Table", ownProps);
  return (
    // A named section is a region landmark.
    <section
      data-slot="table-container"
      data-sticky-first-column={stickyFirstColumn ? "" : undefined}
      aria-label={scrollLabel}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrolling region must be keyboard-scrollable (WCAG 2.1.1)
      tabIndex={0}
      className={cn(
        "relative w-full max-w-full min-w-0 scrollbar-thin overflow-x-auto overscroll-x-contain",
        stickyFirstColumn && STICKY_FIRST_COLUMN,
        stickyHeader && STICKY_HEADER,
      )}
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", size === "sm" && SIZE_SM, className)}
        {...props}
      />
    </section>
  );
}

export function TableHeader(ownProps: ComponentProps<"thead">): ReactElement {
  const { className, ...props } = getDefaults("TableHeader", ownProps);
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />;
}

export function TableBody(ownProps: ComponentProps<"tbody">): ReactElement {
  const { className, ...props } = getDefaults("TableBody", ownProps);
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

export function TableFooter(ownProps: ComponentProps<"tfoot">): ReactElement {
  const { className, ...props } = getDefaults("TableFooter", ownProps);
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  );
}

export function TableRow(ownProps: ComponentProps<"tr">): ReactElement {
  const { className, ...props } = getDefaults("TableRow", ownProps);
  return (
    <tr
      data-slot="table-row"
      className={cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className)}
      {...props}
    />
  );
}

export function TableHead(ownProps: ComponentProps<"th">): ReactElement {
  const { className, ...props } = getDefaults("TableHead", ownProps);
  return (
    <th
      data-slot="table-head"
      className={cn(
        // Dense with a mouse; taller rows on touch screens.
        "h-10 px-2 text-start align-middle font-medium whitespace-nowrap text-foreground pointer-coarse:h-12",
        "[&:has([role=checkbox])]:pe-0",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell(ownProps: ComponentProps<"td">): ReactElement {
  const { className, ...props } = getDefaults("TableCell", ownProps);
  return (
    <td
      data-slot="table-cell"
      className={cn("p-2 align-middle whitespace-nowrap pointer-coarse:py-3 [&:has([role=checkbox])]:pe-0", className)}
      {...props}
    />
  );
}

export function TableCaption(ownProps: ComponentProps<"caption">): ReactElement {
  const { className, ...props } = getDefaults("TableCaption", ownProps);
  return (
    <caption data-slot="table-caption" className={cn("mt-4 text-sm text-muted-foreground", className)} {...props} />
  );
}
