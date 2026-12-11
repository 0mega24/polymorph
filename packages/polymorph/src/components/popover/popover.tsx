"use client";

import { Popover as PopoverPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { useDefaults } from "../../provider/defaults.ts";
import { popoverVariants } from "./popover.styles.ts";

export type PopoverProps = ComponentProps<typeof PopoverPrimitive.Root>;

export function Popover(ownProps: PopoverProps): ReactElement {
  const props = useDefaults<PopoverProps & { className?: string }>("Popover", ownProps);
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export function PopoverTrigger(ownProps: ComponentProps<typeof PopoverPrimitive.Trigger>): ReactElement {
  const props = useDefaults("PopoverTrigger", ownProps);
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

export function PopoverAnchor(ownProps: ComponentProps<typeof PopoverPrimitive.Anchor>): ReactElement {
  const props = useDefaults("PopoverAnchor", ownProps);
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export type PopoverContentProps = ComponentProps<typeof PopoverPrimitive.Content> & {
  /** Where the popover is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
  container?: HTMLElement | null;
};

export function PopoverContent(ownProps: PopoverContentProps): ReactElement {
  const {
    className,
    align = "center",
    sideOffset = 4,
    collisionPadding = 8,
    container = null,
    ...props
  } = useDefaults("PopoverContent", ownProps);
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={popoverVariants({ className })}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}
