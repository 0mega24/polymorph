"use client";

import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { checkGlyph } from "../../icons/builtin/check.tsx";
import { minusGlyph } from "../../icons/builtin/minus.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root>;

/** 16px box with an invisible 24px (mouse) / 44px (touch) tap area. `checked="indeterminate"` shows a dash. */
export function Checkbox(ownProps: CheckboxProps): ReactElement {
  const { className, ...props } = useDefaults("Checkbox", ownProps);
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group/checkbox hit-area size-4 shrink-0 rounded-[4px] border border-input shadow-xs transition-shadow outline-none dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none"
      >
        <ContextGlyph name="check" className="size-3.5 group-data-[state=indeterminate]/checkbox:hidden">
          {checkGlyph}
        </ContextGlyph>
        <ContextGlyph name="minus" className="hidden size-3.5 group-data-[state=indeterminate]/checkbox:block">
          {minusGlyph}
        </ContextGlyph>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
