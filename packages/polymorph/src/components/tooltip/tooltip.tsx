"use client";

import { Tooltip as TooltipPrimitive } from "radix-ui";
import { use, useCallback, useMemo, useRef, useState } from "react";
import type { ComponentProps, MouseEvent, PointerEvent, ReactElement } from "react";

import { useMediaQuery } from "../../hooks/use-media-query.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { TooltipToggleContext } from "./tooltip-context.ts";
import { tooltipVariants } from "./tooltip.styles.ts";

type TooltipProviderProps = ComponentProps<typeof TooltipPrimitive.Provider>;

export function TooltipProvider(ownProps: TooltipProviderProps): ReactElement {
  const { delayDuration = 0, ...props } = useDefaults<TooltipProviderProps & { className?: string }>(
    "TooltipProvider",
    ownProps,
  );
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />;
}

export type TooltipProps = ComponentProps<typeof TooltipPrimitive.Root>;

/** Hover or focus shows it with a mouse or keyboard; on touch screens a tap on the trigger toggles it. */
export function Tooltip(ownProps: TooltipProps): ReactElement {
  const {
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    ...props
  } = useDefaults<TooltipProps & { className?: string }>("Tooltip", ownProps);
  const [uncontrolled, setUncontrolled] = useState(defaultOpen);
  const open = openProp ?? uncontrolled;
  const setOpen = useCallback(
    (next: boolean) => {
      setUncontrolled(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );
  const toggle = useMemo(() => ({ open, setOpen }), [open, setOpen]);
  return (
    <TooltipProvider>
      <TooltipToggleContext value={toggle}>
        <TooltipPrimitive.Root data-slot="tooltip" open={open} onOpenChange={setOpen} {...props} />
      </TooltipToggleContext>
    </TooltipProvider>
  );
}

export function TooltipTrigger(ownProps: ComponentProps<typeof TooltipPrimitive.Trigger>): ReactElement {
  const { onPointerDown, onClick, ...props } = useDefaults("TooltipTrigger", ownProps);
  const toggle = use(TooltipToggleContext);
  const coarse = useMediaQuery("(pointer: coarse)");
  // Radix closes the tooltip on pointer down, so remember whether it was open before that.
  const openBeforeTap = useRef<boolean | null>(null);
  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>): void => {
    openBeforeTap.current = toggle?.open ?? null;
    onPointerDown?.(event);
  };
  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    const wasOpen = openBeforeTap.current;
    openBeforeTap.current = null;
    if (coarse && toggle && wasOpen !== null && !event.defaultPrevented) {
      // Stops Radix's own click handler, which would close it again.
      event.preventDefault();
      toggle.setOpen(!wasOpen);
    }
  };
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      {...props}
    />
  );
}

export type TooltipContentProps = ComponentProps<typeof TooltipPrimitive.Content> & {
  /** Where the tooltip is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
  container?: HTMLElement | null;
};

export function TooltipContent(ownProps: TooltipContentProps): ReactElement {
  const {
    className,
    sideOffset = 4,
    collisionPadding = 8,
    container = null,
    children,
    ...props
  } = useDefaults("TooltipContent", ownProps);
  const styles = tooltipVariants();
  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={styles.content({ className })}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className={styles.arrow()} />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
