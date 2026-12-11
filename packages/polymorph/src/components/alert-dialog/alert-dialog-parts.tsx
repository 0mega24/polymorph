"use client";

import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { useDefaults } from "../../provider/defaults.ts";
import { buttonVariants } from "../button/button.styles.ts";
import { dialogVariants } from "../dialog/dialog.styles.ts";

export function AlertDialogHeader(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = useDefaults("AlertDialogHeader", ownProps);
  return <div data-slot="alert-dialog-header" className={dialogVariants().header({ className })} {...props} />;
}

/** Stacked full-width buttons in the sheet form, a row at the end in the modal form. */
export function AlertDialogFooter(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = useDefaults("AlertDialogFooter", ownProps);
  return <div data-slot="alert-dialog-footer" className={dialogVariants().footer({ className })} {...props} />;
}

export function AlertDialogTitle(ownProps: ComponentProps<typeof AlertDialogPrimitive.Title>): ReactElement {
  const { className, ...props } = useDefaults("AlertDialogTitle", ownProps);
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={dialogVariants().title({ className })}
      {...props}
    />
  );
}

export function AlertDialogDescription(
  ownProps: ComponentProps<typeof AlertDialogPrimitive.Description>,
): ReactElement {
  const { className, ...props } = useDefaults("AlertDialogDescription", ownProps);
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={dialogVariants().description({ className })}
      {...props}
    />
  );
}

export function AlertDialogAction(ownProps: ComponentProps<typeof AlertDialogPrimitive.Action>): ReactElement {
  const { className, ...props } = useDefaults("AlertDialogAction", ownProps);
  return (
    <AlertDialogPrimitive.Action data-slot="alert-dialog-action" className={buttonVariants({ className })} {...props} />
  );
}

export function AlertDialogCancel(ownProps: ComponentProps<typeof AlertDialogPrimitive.Cancel>): ReactElement {
  const { className, ...props } = useDefaults("AlertDialogCancel", ownProps);
  return (
    <AlertDialogPrimitive.Cancel
      data-slot="alert-dialog-cancel"
      className={buttonVariants({ variant: "outline", className })}
      {...props}
    />
  );
}
