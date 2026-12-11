"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type SwitchProps = ComponentProps<typeof SwitchPrimitive.Root>;

/** 32×18px track with an invisible 24px (mouse) / 44px (touch) tap area. The thumb follows text direction. */
export function Switch(ownProps: SwitchProps): ReactElement {
  const { className, ...props } = useDefaults("Switch", ownProps);
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer hit-area inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none",
        "data-[state=checked]:bg-primary data-[state=unchecked]:bg-input dark:data-[state=unchecked]:bg-input/80",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block size-4 rounded-full bg-background ring-0 transition-transform",
          "dark:data-[state=checked]:bg-primary-foreground dark:data-[state=unchecked]:bg-foreground",
          "data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0",
          "rtl:data-[state=checked]:-translate-x-[calc(100%-2px)]",
        )}
      />
    </SwitchPrimitive.Root>
  );
}
