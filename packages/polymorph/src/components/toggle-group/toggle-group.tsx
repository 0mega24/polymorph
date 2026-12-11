"use client";

import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { use, useMemo } from "react";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { toggleVariants } from "../toggle/toggle.styles.ts";
import { ToggleGroupContext } from "./toggle-group-context.ts";

/** Variants whose items stand apart instead of joining into one bar. */
const SEPARATE: ReadonlySet<string> = new Set(["chip", "swatch"]);

export type ToggleGroupProps = ComponentProps<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>;

/**
 * Joined row of toggles (`type="single"` or `"multiple"`); arrow keys move between items. Wraps onto further
 * rows when its container is too narrow, so it never overflows a phone screen.
 */
export function ToggleGroup(ownProps: ToggleGroupProps): ReactElement {
  const { className, variant, size, children, ...props } = useDefaults("ToggleGroup", ownProps);
  const style = useMemo(() => ({ variant, size }), [variant, size]);
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      className={cn(
        "group/toggle-group flex w-fit max-w-full flex-wrap items-center gap-y-1 rounded-control",
        SEPARATE.has(variant ?? "") ? "gap-2" : "ps-px",
        className,
      )}
      {...props}
    >
      <ToggleGroupContext value={style}>{children}</ToggleGroupContext>
    </ToggleGroupPrimitive.Root>
  );
}

export type ToggleGroupItemProps = ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>;

export function ToggleGroupItem(ownProps: ToggleGroupItemProps): ReactElement {
  const { className, variant, size, color, style, ...props } = useDefaults("ToggleGroupItem", ownProps);
  const group = use(ToggleGroupContext);
  const itemVariant = group.variant ?? variant;
  const itemSize = group.size ?? size;
  const itemStyle = useMemo(
    () => (itemVariant === "swatch" && color !== undefined ? { ...style, backgroundColor: color } : style),
    [itemVariant, color, style],
  );
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      data-variant={itemVariant}
      data-size={itemSize}
      className={cn(
        toggleVariants({ variant: itemVariant, size: itemSize }),
        // Neighbours overlap by 1px so outline borders don't double; the group's 1px start padding absorbs the first.
        !SEPARATE.has(itemVariant ?? "") &&
          "-ms-px min-w-0 shrink-0 rounded-none px-3 shadow-none first:rounded-s-control last:rounded-e-control focus:z-10 focus-visible:z-10",
        itemVariant === "chip" && "px-3",
        className,
      )}
      style={itemStyle}
      {...props}
    />
  );
}
