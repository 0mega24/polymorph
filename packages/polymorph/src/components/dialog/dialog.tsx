"use client";

import { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { usePresentation } from "../../hooks/use-presentation.ts";
import type { Presentation } from "../../hooks/use-presentation.ts";
import { closeGlyph } from "../../icons/builtin/close.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { dismissHandlers } from "../overlay/overlay-options.ts";
import type { Backdrop, OverlayOptions } from "../overlay/overlay-options.ts";
import { dialogVariants } from "./dialog.styles.ts";

export type DialogProps = ComponentProps<typeof DialogPrimitive.Root>;

export function Dialog(ownProps: DialogProps): ReactElement {
  const props = useDefaults<DialogProps & { className?: string }>("Dialog", ownProps);
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger(ownProps: ComponentProps<typeof DialogPrimitive.Trigger>): ReactElement {
  const props = useDefaults("DialogTrigger", ownProps);
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

type DialogPortalProps = ComponentProps<typeof DialogPrimitive.Portal>;

export function DialogPortal(ownProps: DialogPortalProps): ReactElement {
  const props = useDefaults<DialogPortalProps & { className?: string }>("DialogPortal", ownProps);
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

export function DialogClose(ownProps: ComponentProps<typeof DialogPrimitive.Close>): ReactElement {
  const props = useDefaults("DialogClose", ownProps);
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export function DialogOverlay(
  ownProps: ComponentProps<typeof DialogPrimitive.Overlay> & { backdrop?: Backdrop },
): ReactElement {
  const { className, backdrop = "dim", ...props } = useDefaults("DialogOverlay", ownProps);
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={dialogVariants({ backdrop }).overlay({ className })}
      {...props}
    />
  );
}

export type DialogContentProps = ComponentProps<typeof DialogPrimitive.Content> &
  OverlayOptions & {
    /** `auto` (default): bottom sheet on compact or touch screens, centred modal on expanded screens with a mouse. */
    presentation?: Presentation;
    showCloseButton?: boolean;
    /** Accessible name of the close button. */
    closeLabel?: string;
    /** Where the dialog is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
    container?: HTMLElement | null;
    /** Width of the centred dialog; the sheet form stays full width. */
    size?: "sm" | "md" | "lg";
    /** Covers the whole viewport with safe-area padding, for editors and wizards. */
    fullScreen?: boolean;
  };

export function DialogContent(ownProps: DialogContentProps): ReactElement {
  const {
    className,
    children,
    presentation = "auto",
    showCloseButton = true,
    closeLabel = "Close",
    container = null,
    backdrop = "dim",
    size = "md",
    fullScreen = false,
    closeOnOutsideClick,
    closeOnEscape,
    onInteractOutside,
    onEscapeKeyDown,
    ...props
  } = useDefaults("DialogContent", ownProps);
  const auto = usePresentation(presentation); // always called: hooks cannot be conditional
  const resolved = fullScreen ? "full" : auto;
  const styles = dialogVariants({ presentation: resolved, size });
  return (
    <DialogPortal container={container}>
      <DialogOverlay backdrop={backdrop} />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-presentation={resolved}
        className={styles.content({ className })}
        {...props}
        {...dismissHandlers({ closeOnOutsideClick, closeOnEscape }, { onInteractOutside, onEscapeKeyDown })}
      >
        {children}
        {showCloseButton ? (
          <DialogPrimitive.Close data-slot="dialog-close" className={styles.close()}>
            <ContextGlyph name="close" className="size-4">
              {closeGlyph}
            </ContextGlyph>
            <span className="sr-only">{closeLabel}</span>
          </DialogPrimitive.Close>
        ) : null}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}
