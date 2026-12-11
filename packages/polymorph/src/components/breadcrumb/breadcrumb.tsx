import type { ComponentProps, ReactElement } from "react";

import { chevronRightGlyph } from "../../icons/builtin/chevron-right.tsx";
import { moreHorizontalGlyph } from "../../icons/builtin/more-horizontal.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";

/** Pass `aria-label` (e.g. "Breadcrumb") so the landmark has a name. */
export function Breadcrumb(ownProps: ComponentProps<"nav">): ReactElement {
  const props = getDefaults("Breadcrumb", ownProps);
  return <nav data-slot="breadcrumb" {...props} />;
}

export function BreadcrumbList(ownProps: ComponentProps<"ol">): ReactElement {
  const { className, ...props } = getDefaults("BreadcrumbList", ownProps);
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn("flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground", className)}
      {...props}
    />
  );
}

export function BreadcrumbItem(ownProps: ComponentProps<"li">): ReactElement {
  const { className, ...props } = getDefaults("BreadcrumbItem", ownProps);
  return <li data-slot="breadcrumb-item" className={cn("inline-flex items-center gap-1.5", className)} {...props} />;
}

export type BreadcrumbLinkProps = ComponentProps<"a"> & { asChild?: boolean };

export function BreadcrumbLink(ownProps: BreadcrumbLinkProps): ReactElement {
  const { className, asChild = false, ...props } = getDefaults("BreadcrumbLink", ownProps);
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn("hit-area transition-colors hover:text-foreground", className)}
      {...props}
    />
  );
}

export function BreadcrumbPage(ownProps: ComponentProps<"span">): ReactElement {
  const { className, ...props } = getDefaults("BreadcrumbPage", ownProps);
  return (
    <span data-slot="breadcrumb-page" aria-current="page" className={cn("text-foreground", className)} {...props} />
  );
}

export function BreadcrumbSeparator(ownProps: ComponentProps<"li">): ReactElement {
  const { className, children, ...props } = getDefaults("BreadcrumbSeparator", ownProps);
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5 rtl:[&>svg]:rotate-180", className)}
      {...props}
    >
      {children ?? <Glyph name="chevron-right">{chevronRightGlyph}</Glyph>}
    </li>
  );
}

export type BreadcrumbEllipsisProps = ComponentProps<"span"> & {
  /** Screen-reader text, e.g. "More". */
  label: string;
};

export function BreadcrumbEllipsis(ownProps: BreadcrumbEllipsisProps): ReactElement {
  const { className, label, ...props } = getDefaults("BreadcrumbEllipsis", ownProps);
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      className={cn("flex size-6 items-center justify-center", className)}
      {...props}
    >
      <Glyph name="more-horizontal" className="size-4">
        {moreHorizontalGlyph}
      </Glyph>
      <span className="sr-only">{label}</span>
    </span>
  );
}
