import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { itemMediaVariants, itemVariants } from "./item.styles.ts";

export type ItemProps = ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & {
    /** Render the child element (e.g. a link) as the item. */
    asChild?: boolean;
  };

export type ItemMediaProps = ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>;

export function ItemGroup(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("ItemGroup", ownProps);
  return <div data-slot="item-group" className={cn("group/item-group flex flex-col", className)} {...props} />;
}

export function ItemSeparator(ownProps: ComponentProps<"hr">): ReactElement {
  const { className, ...props } = getDefaults("ItemSeparator", ownProps);
  return (
    <hr
      data-slot="item-separator"
      className={cn("my-0 w-full shrink-0 border-t border-border", className)}
      {...props}
    />
  );
}

export function Item(ownProps: ItemProps): ReactElement {
  const { className, variant, size, asChild = false, ...props } = getDefaults("Item", ownProps);
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="item"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      className={itemVariants({ variant, size, className })}
      {...props}
    />
  );
}

export function ItemMedia(ownProps: ItemMediaProps): ReactElement {
  const { className, variant, ...props } = getDefaults("ItemMedia", ownProps);
  return (
    <div
      data-slot="item-media"
      data-variant={variant ?? "default"}
      className={itemMediaVariants({ variant, className })}
      {...props}
    />
  );
}

export function ItemContent(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("ItemContent", ownProps);
  return (
    <div
      data-slot="item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-1 [&+[data-slot=item-content]]:flex-none", className)}
      {...props}
    />
  );
}

export function ItemTitle(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("ItemTitle", ownProps);
  return (
    <div
      data-slot="item-title"
      className={cn("flex w-fit max-w-full items-center gap-2 leading-snug font-medium wrap-anywhere", className)}
      {...props}
    />
  );
}

export function ItemDescription(ownProps: ComponentProps<"p">): ReactElement {
  const { className, ...props } = getDefaults("ItemDescription", ownProps);
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 leading-normal font-normal wrap-break-word text-muted-foreground",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function ItemActions(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("ItemActions", ownProps);
  return (
    <div
      data-slot="item-actions"
      // Narrow item: actions get their own row under the content. Wider: they sit at the end of the row.
      className={cn("flex basis-full flex-wrap items-center gap-2 @sm/item:basis-auto", className)}
      {...props}
    />
  );
}

export function ItemHeader(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("ItemHeader", ownProps);
  return (
    <div
      data-slot="item-header"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}

export function ItemFooter(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("ItemFooter", ownProps);
  return (
    <div
      data-slot="item-footer"
      className={cn("flex basis-full items-center justify-between gap-2", className)}
      {...props}
    />
  );
}
