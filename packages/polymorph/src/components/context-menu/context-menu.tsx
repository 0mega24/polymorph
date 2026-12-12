"use client";

import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { dropdownMenuVariants } from "../dropdown-menu/dropdown-menu.styles.ts";

export type ContextMenuProps = ComponentProps<typeof ContextMenuPrimitive.Root>;

/**
 * A menu opened by right-click, long-press, or Shift+F10 / the menu key. It is hidden, so touch and keyboard users
 * may not find it: every action in it must also be in a visible control, such as a row's `DropdownMenu`.
 */
export function ContextMenu(ownProps: ContextMenuProps): ReactElement {
  const props = useDefaults<ContextMenuProps & { className?: string }>("ContextMenu", ownProps);
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

export function ContextMenuTrigger(ownProps: ComponentProps<typeof ContextMenuPrimitive.Trigger>): ReactElement {
  const props = useDefaults("ContextMenuTrigger", ownProps);
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
}

export type ContextMenuContentProps = ComponentProps<typeof ContextMenuPrimitive.Content> & {
  /** Where the menu is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
  container?: HTMLElement | null;
};

export function ContextMenuContent(ownProps: ContextMenuContentProps): ReactElement {
  const { className, collisionPadding = 8, container = null, ...props } = useDefaults("ContextMenuContent", ownProps);
  return (
    <ContextMenuPrimitive.Portal container={container}>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        collisionPadding={collisionPadding}
        // The shared content slot names the dropdown's Radix variables; tailwind-merge swaps in the context menu's.
        className={dropdownMenuVariants().content({
          className: cn(
            "max-h-(--radix-context-menu-content-available-height) origin-(--radix-context-menu-content-transform-origin)",
            className,
          ),
        })}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}

export function ContextMenuGroup(ownProps: ComponentProps<typeof ContextMenuPrimitive.Group>): ReactElement {
  const props = useDefaults("ContextMenuGroup", ownProps);
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />;
}

export type ContextMenuItemProps = ComponentProps<typeof ContextMenuPrimitive.Item> &
  VariantProps<typeof dropdownMenuVariants>;

export function ContextMenuItem(ownProps: ContextMenuItemProps): ReactElement {
  const { className, inset = false, variant = "default", ...props } = useDefaults("ContextMenuItem", ownProps);
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset ? "" : undefined}
      data-variant={variant}
      className={dropdownMenuVariants({ inset, variant }).item({ className })}
      {...props}
    />
  );
}

export function ContextMenuLabel(
  ownProps: ComponentProps<typeof ContextMenuPrimitive.Label> & { inset?: boolean },
): ReactElement {
  const { className, inset = false, ...props } = useDefaults("ContextMenuLabel", ownProps);
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset ? "" : undefined}
      className={dropdownMenuVariants({ inset }).label({ className })}
      {...props}
    />
  );
}

export function ContextMenuSeparator(ownProps: ComponentProps<typeof ContextMenuPrimitive.Separator>): ReactElement {
  const { className, ...props } = useDefaults("ContextMenuSeparator", ownProps);
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      className={dropdownMenuVariants().separator({ className })}
      {...props}
    />
  );
}

/** Keyboard shortcut hint. Hidden on touch screens, where there is no keyboard to press it on. */
export function ContextMenuShortcut(ownProps: ComponentProps<"span">): ReactElement {
  const { className, ...props } = useDefaults("ContextMenuShortcut", ownProps);
  return (
    <span data-slot="context-menu-shortcut" className={dropdownMenuVariants().shortcut({ className })} {...props} />
  );
}
