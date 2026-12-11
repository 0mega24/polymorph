"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { useDefaults } from "../../provider/defaults.ts";
import { dialogVariants } from "./dialog.styles.ts";

export function DialogHeader(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = useDefaults("DialogHeader", ownProps);
  return <div data-slot="dialog-header" className={dialogVariants().header({ className })} {...props} />;
}

/** Stacked full-width buttons in the sheet form, a row at the end in the modal form. */
export function DialogFooter(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = useDefaults("DialogFooter", ownProps);
  return <div data-slot="dialog-footer" className={dialogVariants().footer({ className })} {...props} />;
}

export function DialogTitle(ownProps: ComponentProps<typeof DialogPrimitive.Title>): ReactElement {
  const { className, ...props } = useDefaults("DialogTitle", ownProps);
  return (
    <DialogPrimitive.Title data-slot="dialog-title" className={dialogVariants().title({ className })} {...props} />
  );
}

export function DialogDescription(ownProps: ComponentProps<typeof DialogPrimitive.Description>): ReactElement {
  const { className, ...props } = useDefaults("DialogDescription", ownProps);
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={dialogVariants().description({ className })}
      {...props}
    />
  );
}
