"use client";

import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { usePresentation } from "../../hooks/use-presentation.ts";
import type { Presentation } from "../../hooks/use-presentation.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { dialogVariants } from "../dialog/dialog.styles.ts";
import type { Backdrop, OverlayOptions } from "../overlay/overlay-options.ts";

export type AlertDialogProps = ComponentProps<typeof AlertDialogPrimitive.Root>;

export function AlertDialog(ownProps: AlertDialogProps): ReactElement {
  const props = useDefaults<AlertDialogProps & { className?: string }>("AlertDialog", ownProps);
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

export function AlertDialogTrigger(ownProps: ComponentProps<typeof AlertDialogPrimitive.Trigger>): ReactElement {
  const props = useDefaults("AlertDialogTrigger", ownProps);
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

type AlertDialogPortalProps = ComponentProps<typeof AlertDialogPrimitive.Portal>;

export function AlertDialogPortal(ownProps: AlertDialogPortalProps): ReactElement {
  const props = useDefaults<AlertDialogPortalProps & { className?: string }>("AlertDialogPortal", ownProps);
  return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />;
}

export function AlertDialogOverlay(
  ownProps: ComponentProps<typeof AlertDialogPrimitive.Overlay> & { backdrop?: Backdrop },
): ReactElement {
  const { className, backdrop = "dim", ...props } = useDefaults("AlertDialogOverlay", ownProps);
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={dialogVariants({ backdrop }).overlay({ className })}
      {...props}
    />
  );
}

export type AlertDialogContentProps = ComponentProps<typeof AlertDialogPrimitive.Content> &
  Pick<OverlayOptions, "backdrop"> & {
    /** `auto` (default): bottom sheet on compact or touch screens, centred modal on expanded screens with a mouse. */
    presentation?: Presentation;
    /** Where the dialog is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
    container?: HTMLElement | null;
  };

export function AlertDialogContent(ownProps: AlertDialogContentProps): ReactElement {
  const {
    className,
    presentation = "auto",
    container = null,
    backdrop = "dim",
    ...props
  } = useDefaults("AlertDialogContent", ownProps);
  const resolved = usePresentation(presentation);
  return (
    <AlertDialogPortal container={container}>
      <AlertDialogOverlay backdrop={backdrop} />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        data-presentation={resolved}
        className={dialogVariants({ presentation: resolved }).content({ className })}
        {...props}
      />
    </AlertDialogPortal>
  );
}
