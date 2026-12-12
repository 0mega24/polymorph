"use client";

import { Dialog as SheetPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { closeGlyph } from "../../icons/builtin/close.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { dialogVariants } from "../dialog/dialog.styles.ts";
import { dismissHandlers } from "../overlay/overlay-options.ts";
import type { Backdrop, OverlayOptions } from "../overlay/overlay-options.ts";
import { sheetVariants } from "./sheet.styles.ts";

export type SheetProps = ComponentProps<typeof SheetPrimitive.Root>;

export function Sheet(ownProps: SheetProps): ReactElement {
  const props = useDefaults<SheetProps & { className?: string }>("Sheet", ownProps);
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

export function SheetTrigger(ownProps: ComponentProps<typeof SheetPrimitive.Trigger>): ReactElement {
  const props = useDefaults("SheetTrigger", ownProps);
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

export function SheetClose(ownProps: ComponentProps<typeof SheetPrimitive.Close>): ReactElement {
  const props = useDefaults("SheetClose", ownProps);
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

type SheetPortalProps = ComponentProps<typeof SheetPrimitive.Portal>;

export function SheetPortal(ownProps: SheetPortalProps): ReactElement {
  const props = useDefaults<SheetPortalProps & { className?: string }>("SheetPortal", ownProps);
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

export function SheetOverlay(
  ownProps: ComponentProps<typeof SheetPrimitive.Overlay> & { backdrop?: Backdrop },
): ReactElement {
  const { className, backdrop = "dim", ...props } = useDefaults("SheetOverlay", ownProps);
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={dialogVariants({ backdrop }).overlay({ className })}
      {...props}
    />
  );
}

export type SheetContentProps = ComponentProps<typeof SheetPrimitive.Content> &
  VariantProps<typeof sheetVariants> &
  OverlayOptions & {
    showCloseButton?: boolean;
    /** Accessible name of the close button. */
    closeLabel?: string;
    /** Where the sheet is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
    container?: HTMLElement | null;
  };

/**
 * `side` is logical: `start` and `end` swap in right-to-left layouts. `size` sets the width of a start/end sheet and
 * the maximum height of a top/bottom sheet; `fullScreen` covers the viewport with safe-area padding.
 */
export function SheetContent(ownProps: SheetContentProps): ReactElement {
  const {
    className,
    children,
    side = "end",
    size = "md",
    fullScreen = false,
    showCloseButton = true,
    closeLabel = "Close",
    container = null,
    backdrop = "dim",
    closeOnOutsideClick,
    closeOnEscape,
    onInteractOutside,
    onEscapeKeyDown,
    ...props
  } = useDefaults("SheetContent", ownProps);
  return (
    <SheetPortal container={container}>
      <SheetOverlay backdrop={backdrop} />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={sheetVariants({ side, size, fullScreen, className })}
        {...props}
        {...dismissHandlers({ closeOnOutsideClick, closeOnEscape }, { onInteractOutside, onEscapeKeyDown })}
      >
        {children}
        {showCloseButton ? (
          <SheetPrimitive.Close data-slot="sheet-close" className={dialogVariants().close()}>
            <ContextGlyph name="close" className="size-4">
              {closeGlyph}
            </ContextGlyph>
            <span className="sr-only">{closeLabel}</span>
          </SheetPrimitive.Close>
        ) : null}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}
