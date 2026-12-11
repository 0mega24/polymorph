"use client";

import { Dialog as SheetPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { dialogVariants } from "../dialog/dialog.styles.ts";

export function SheetHeader(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = useDefaults("SheetHeader", ownProps);
  return <div data-slot="sheet-header" className={cn("flex flex-col gap-1.5", className)} {...props} />;
}

/** Pinned to the bottom of the sheet; buttons stack full width. */
export function SheetFooter(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = useDefaults("SheetFooter", ownProps);
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col gap-2", className)} {...props} />;
}

export function SheetTitle(ownProps: ComponentProps<typeof SheetPrimitive.Title>): ReactElement {
  const { className, ...props } = useDefaults("SheetTitle", ownProps);
  return <SheetPrimitive.Title data-slot="sheet-title" className={dialogVariants().title({ className })} {...props} />;
}

export function SheetDescription(ownProps: ComponentProps<typeof SheetPrimitive.Description>): ReactElement {
  const { className, ...props } = useDefaults("SheetDescription", ownProps);
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={dialogVariants().description({ className })}
      {...props}
    />
  );
}
