import type { ComponentProps, ReactElement } from "react";

import { chevronLeftGlyph } from "../../icons/builtin/chevron-left.tsx";
import { chevronRightGlyph } from "../../icons/builtin/chevron-right.tsx";
import { moreHorizontalGlyph } from "../../icons/builtin/more-horizontal.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { Slot, Slottable } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";
import { buttonVariants } from "../button/button.styles.ts";

/** Pass `aria-label` (e.g. "Pages") so the landmark has a name. Server-safe: each page is a link. */
export function Pagination(ownProps: ComponentProps<"nav">): ReactElement {
  const { className, ...props } = getDefaults("Pagination", ownProps);
  return <nav data-slot="pagination" className={cn("mx-auto flex w-full justify-center", className)} {...props} />;
}

export function PaginationContent(ownProps: ComponentProps<"ul">): ReactElement {
  const { className, ...props } = getDefaults("PaginationContent", ownProps);
  return (
    <ul data-slot="pagination-content" className={cn("flex flex-wrap items-center gap-1", className)} {...props} />
  );
}

export function PaginationItem(ownProps: ComponentProps<"li">): ReactElement {
  const props = getDefaults("PaginationItem", ownProps);
  return <li data-slot="pagination-item" {...props} />;
}

export type PaginationLinkProps = ComponentProps<"a"> & {
  /** The current page: sets `aria-current="page"`. */
  isActive?: boolean;
  /** Render the child (a router link, or a button for client state) with the link's styles. */
  asChild?: boolean;
};

// A link with no page (first or last page) gets `aria-disabled` and no `href`.
const LINK = "min-w-9 px-2 aria-disabled:pointer-events-none aria-disabled:opacity-50";

export function PaginationLink(ownProps: PaginationLinkProps): ReactElement {
  const { className, isActive = false, asChild = false, ...props } = getDefaults("PaginationLink", ownProps);
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="pagination-link"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={buttonVariants({ variant: isActive ? "outline" : "ghost", className: cn(LINK, className) })}
      {...props}
    />
  );
}

/** The children are the visible text (e.g. "Previous"); the arrow flips in right-to-left languages. */
export function PaginationPrevious(ownProps: PaginationLinkProps): ReactElement {
  const { className, children, ...props } = getDefaults("PaginationPrevious", ownProps);
  return (
    <PaginationLink data-slot="pagination-previous" className={cn("ps-2.5", className)} {...props}>
      <Glyph name="chevron-left" className="rtl:rotate-180">
        {chevronLeftGlyph}
      </Glyph>
      <Slottable>{children}</Slottable>
    </PaginationLink>
  );
}

/** The children are the visible text (e.g. "Next"); the arrow flips in right-to-left languages. */
export function PaginationNext(ownProps: PaginationLinkProps): ReactElement {
  const { className, children, ...props } = getDefaults("PaginationNext", ownProps);
  return (
    <PaginationLink data-slot="pagination-next" className={cn("pe-2.5", className)} {...props}>
      <Slottable>{children}</Slottable>
      <Glyph name="chevron-right" className="rtl:rotate-180">
        {chevronRightGlyph}
      </Glyph>
    </PaginationLink>
  );
}

export type PaginationEllipsisProps = ComponentProps<"span"> & {
  /** Screen-reader text, e.g. "More pages". */
  label: string;
};

export function PaginationEllipsis(ownProps: PaginationEllipsisProps): ReactElement {
  const { className, label, ...props } = getDefaults("PaginationEllipsis", ownProps);
  return (
    <span
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <Glyph name="more-horizontal" className="size-4">
        {moreHorizontalGlyph}
      </Glyph>
      <span className="sr-only">{label}</span>
    </span>
  );
}
