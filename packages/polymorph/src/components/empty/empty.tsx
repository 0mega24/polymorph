import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { emptyMediaVariants } from "./empty.styles.ts";

export type EmptyMediaProps = ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>;

export function Empty(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("Empty", ownProps);
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance medium:p-12",
        className,
      )}
      {...props}
    />
  );
}

export function EmptyHeader(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("EmptyHeader", ownProps);
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-sm min-w-0 flex-col items-center gap-2 text-center", className)}
      {...props}
    />
  );
}

export function EmptyMedia(ownProps: EmptyMediaProps): ReactElement {
  const { className, variant, ...props } = getDefaults("EmptyMedia", ownProps);
  return (
    <div
      data-slot="empty-media"
      data-variant={variant ?? "default"}
      className={emptyMediaVariants({ variant, className })}
      {...props}
    />
  );
}

export function EmptyTitle(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("EmptyTitle", ownProps);
  return (
    <div
      data-slot="empty-title"
      className={cn("max-w-full text-lg font-medium tracking-tight wrap-anywhere", className)}
      {...props}
    />
  );
}

export function EmptyDescription(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("EmptyDescription", ownProps);
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "max-w-full text-sm/relaxed wrap-anywhere text-muted-foreground",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function EmptyContent(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("EmptyContent", ownProps);
  return (
    <div
      data-slot="empty-content"
      className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance", className)}
      {...props}
    />
  );
}
