import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

// The card is its own container: padding and the header's action column adapt to the card's width, not the screen's.
const INSET = "px-4 @sm/card:px-card";

export type CardProps = ComponentProps<"div"> & {
  /**
   * `shot` frames a picture or product screenshot: a hairline in every shape, no padding, clipped corners.
   * `featured` outlines the card (the highlighted plan) at the preset's offset.
   */
  variant?: "default" | "shot" | "featured";
};

const VARIANTS = {
  default: "",
  shot: "gap-0 overflow-hidden rounded-lg border border-t border-t-border bg-card py-0 text-xs @sm/card:gap-0 @sm/card:py-0",
  featured: "outline-2 outline-offset-(--pm-feature-offset,0.625rem) outline-brand",
} as const;

export function Card(ownProps: CardProps): ReactElement {
  const { className, variant = "default", ...props } = getDefaults("Card", ownProps);
  return (
    <div
      data-slot="card"
      data-variant={variant}
      className={cn(
        "@container/card flex min-w-0 flex-col gap-4 rounded-xl border-(length:--pm-card-border-width,1px) border-t-(length:--pm-card-rule-width,var(--pm-card-border-width,1px)) border-t-(color:--pm-card-rule-color,var(--border)) bg-card-surface py-4 text-card-foreground shadow-card @sm/card:gap-6 @sm/card:py-card",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("CardHeader", ownProps);
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min grid-cols-[minmax(0,1fr)] grid-rows-[auto_auto] items-start gap-1.5 has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto] [.border-b]:pb-4 @sm/card:[.border-b]:pb-6",
        INSET,
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("CardTitle", ownProps);
  return (
    <div data-slot="card-title" className={cn("leading-snug font-semibold wrap-break-word", className)} {...props} />
  );
}

export function CardDescription(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("CardDescription", ownProps);
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm wrap-break-word text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardAction(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("CardAction", ownProps);
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

export function CardContent(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("CardContent", ownProps);
  return <div data-slot="card-content" className={cn("min-w-0", INSET, className)} {...props} />;
}

export function CardFooter(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("CardFooter", ownProps);
  return (
    <div
      data-slot="card-footer"
      className={cn("flex flex-wrap items-center gap-2 [.border-t]:pt-4 @sm/card:[.border-t]:pt-6", INSET, className)}
      {...props}
    />
  );
}
