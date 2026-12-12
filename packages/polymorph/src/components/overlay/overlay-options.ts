import type { Dialog as DialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";

/** How a modal overlay covers the page. `none` still blocks clicks (a transparent layer). A nested overlay never dims twice. */
export type Backdrop = "dim" | "blur" | "none";

export type OverlayOptions = {
  /** How the page behind the overlay looks. Defaults to `dim`. */
  backdrop?: Backdrop;
  /** Close when the user clicks or moves focus outside. Defaults to `true`. */
  closeOnOutsideClick?: boolean;
  /** Close when the user presses Escape. Defaults to `true`. */
  closeOnEscape?: boolean;
};

type Content = ComponentProps<typeof DialogPrimitive.Content>;
// `| undefined` lets components pass their destructured props straight through.
type Handlers = { [Name in "onInteractOutside" | "onEscapeKeyDown"]?: Content[Name] | undefined };
type Dismiss = { closeOnOutsideClick?: boolean | undefined; closeOnEscape?: boolean | undefined };

/** Radix dismiss handlers that respect the options and still call the app's own handlers. */
export function dismissHandlers(
  { closeOnOutsideClick = true, closeOnEscape = true }: Dismiss,
  { onInteractOutside, onEscapeKeyDown }: Handlers,
): { [Name in keyof Handlers]-?: NonNullable<Content[Name]> } {
  return {
    onInteractOutside: (event) => {
      onInteractOutside?.(event);
      if (!closeOnOutsideClick) {
        event.preventDefault();
      }
    },
    onEscapeKeyDown: (event) => {
      onEscapeKeyDown?.(event);
      if (!closeOnEscape) {
        event.preventDefault();
      }
    },
  };
}
