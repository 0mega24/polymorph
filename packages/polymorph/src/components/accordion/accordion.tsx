"use client";

import { Accordion as AccordionPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { chevronDownGlyph } from "../../icons/builtin/chevron-down.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export function Accordion(ownProps: ComponentProps<typeof AccordionPrimitive.Root>): ReactElement {
  const { className, ...props } = useDefaults("Accordion", ownProps);
  return <AccordionPrimitive.Root data-slot="accordion" className={cn("min-w-0", className)} {...props} />;
}

export function AccordionItem(ownProps: ComponentProps<typeof AccordionPrimitive.Item>): ReactElement {
  const { className, ...props } = useDefaults("AccordionItem", ownProps);
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-b last:border-b-0", className)}
      {...props}
    />
  );
}

export function AccordionTrigger(ownProps: ComponentProps<typeof AccordionPrimitive.Trigger>): ReactElement {
  const { className, children, ...props } = useDefaults("AccordionTrigger", ownProps);
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex min-w-0 flex-1 items-start justify-between gap-4 rounded-md py-4 text-start text-sm font-medium",
          "wrap-break-word transition-all outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "disabled:pointer-events-none disabled:opacity-50 pointer-coarse:min-h-11",
          className,
        )}
        {...props}
      >
        {children}
        <ContextGlyph
          name="chevron-down"
          className="pointer-events-none size-4 translate-y-0.5 text-muted-foreground transition-transform duration-200 group-data-[state=open]/accordion-trigger:rotate-180"
        >
          {chevronDownGlyph}
        </ContextGlyph>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent(ownProps: ComponentProps<typeof AccordionPrimitive.Content>): ReactElement {
  const { className, children, ...props } = useDefaults("AccordionContent", ownProps);
  return (
    <AccordionPrimitive.Content data-slot="accordion-content" className="overflow-hidden text-sm" {...props}>
      <div className={cn("pt-0 pb-4 wrap-break-word", className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
