"use client";

import { Label as LabelPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;

export function Label(ownProps: LabelProps): ReactElement {
  const { className, ...props } = useDefaults("Label", ownProps);
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
