"use client";

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>;

/** Arrow keys move the selection; Tab leaves the group. */
export function RadioGroup(ownProps: RadioGroupProps): ReactElement {
  const { className, ...props } = useDefaults("RadioGroup", ownProps);
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}

export type RadioGroupItemProps = ComponentProps<typeof RadioGroupPrimitive.Item>;

/** 16px circle with an invisible 24px (mouse) / 44px (touch) tap area. */
export function RadioGroupItem(ownProps: RadioGroupItemProps): ReactElement {
  const { className, ...props } = useDefaults("RadioGroupItem", ownProps);
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "hit-area aspect-square size-4 shrink-0 rounded-marker border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-full items-center justify-center"
      >
        {/* A plain dot rather than the "circle" icon, which is an outline in some icon libraries. */}
        <span className="size-2 rounded-marker bg-current" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
