"use client";

import { Tabs as TabsPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export function Tabs(ownProps: ComponentProps<typeof TabsPrimitive.Root>): ReactElement {
  const { className, ...props } = useDefaults("Tabs", ownProps);
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex min-w-0 flex-col gap-2 data-[orientation=vertical]:flex-row", className)}
      {...props}
    />
  );
}

/** Scrolls sideways with snapping when the triggers don't fit, instead of overflowing the page. */
export function TabsList(ownProps: ComponentProps<typeof TabsPrimitive.List>): ReactElement {
  const { className, ...props } = useDefaults("TabsList", ownProps);
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "inline-flex h-9 w-fit max-w-full items-center rounded-lg bg-muted p-[3px] text-foreground",
        "snap-x snap-mandatory scroll-px-[3px] scrollbar-none overflow-x-auto overscroll-x-contain pointer-coarse:h-auto",
        "data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger(ownProps: ComponentProps<typeof TabsPrimitive.Trigger>): ReactElement {
  const { className, ...props } = useDefaults("TabsTrigger", ownProps);
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex h-full flex-1 shrink-0 snap-start items-center justify-center gap-1.5 rounded-control border border-transparent px-3 py-1",
        "text-sm font-medium whitespace-nowrap text-foreground transition-[color,box-shadow] outline-none",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:shadow-sm",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        // At least 44px on touch screens; the denser 30px row with a mouse.
        "data-[orientation=vertical]:justify-start pointer-coarse:min-h-11 pointer-coarse:min-w-11",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent(ownProps: ComponentProps<typeof TabsPrimitive.Content>): ReactElement {
  const { className, ...props } = useDefaults("TabsContent", ownProps);
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("min-w-0 flex-1", className)} {...props} />;
}
