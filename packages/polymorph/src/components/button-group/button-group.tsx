"use client";

import { Separator } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { buttonGroupVariants } from "./button-group.styles.ts";

export type ButtonGroupProps = ComponentProps<"fieldset"> & VariantProps<typeof buttonGroupVariants>;

/** Joins buttons, inputs and selects into one control. Give it an `aria-label` describing the group. */
export function ButtonGroup(ownProps: ButtonGroupProps): ReactElement {
  const { className, orientation = "horizontal", ...props } = useDefaults("ButtonGroup", ownProps);
  return (
    <fieldset
      data-slot="button-group"
      data-orientation={orientation}
      className={buttonGroupVariants({ orientation, className })}
      {...props}
    />
  );
}

export type ButtonGroupTextProps = ComponentProps<"div"> & {
  /** Style the child element (e.g. a `<label>`) instead of rendering a `<div>`. */
  asChild?: boolean;
};

export function ButtonGroupText(ownProps: ButtonGroupTextProps): ReactElement {
  const { className, asChild = false, ...props } = useDefaults("ButtonGroupText", ownProps);
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="button-group-text"
      className={cn(
        "flex items-center gap-2 rounded-control border bg-muted px-4 text-sm font-medium shadow-xs",
        "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export type ButtonGroupSeparatorProps = ComponentProps<typeof Separator.Root>;

/** A line between buttons that have no border of their own. Vertical by default (for a horizontal group). */
export function ButtonGroupSeparator(ownProps: ButtonGroupSeparatorProps): ReactElement {
  const {
    className,
    orientation = "vertical",
    decorative = true,
    ...props
  } = useDefaults("ButtonGroupSeparator", ownProps);
  return (
    <Separator.Root
      data-slot="button-group-separator"
      orientation={orientation}
      decorative={decorative}
      className={cn(
        "relative m-0! shrink-0 self-stretch bg-input",
        "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-auto data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-px",
        className,
      )}
      {...props}
    />
  );
}
