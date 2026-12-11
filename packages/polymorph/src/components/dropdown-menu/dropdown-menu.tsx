"use client";

import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { chevronRightGlyph } from "../../icons/builtin/chevron-right.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { dropdownMenuVariants } from "./dropdown-menu.styles.ts";

export type DropdownMenuProps = ComponentProps<typeof DropdownMenuPrimitive.Root>;

export function DropdownMenu(ownProps: DropdownMenuProps): ReactElement {
  const props = useDefaults<DropdownMenuProps & { className?: string }>("DropdownMenu", ownProps);
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

type DropdownMenuPortalProps = ComponentProps<typeof DropdownMenuPrimitive.Portal>;

export function DropdownMenuPortal(ownProps: DropdownMenuPortalProps): ReactElement {
  const props = useDefaults<DropdownMenuPortalProps & { className?: string }>("DropdownMenuPortal", ownProps);
  return <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

export function DropdownMenuTrigger(ownProps: ComponentProps<typeof DropdownMenuPrimitive.Trigger>): ReactElement {
  const props = useDefaults("DropdownMenuTrigger", ownProps);
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

export type DropdownMenuContentProps = ComponentProps<typeof DropdownMenuPrimitive.Content> & {
  /** Where the menu is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
  container?: HTMLElement | null;
};

export function DropdownMenuContent(ownProps: DropdownMenuContentProps): ReactElement {
  const {
    className,
    sideOffset = 4,
    collisionPadding = 8,
    container = null,
    ...props
  } = useDefaults("DropdownMenuContent", ownProps);
  return (
    <DropdownMenuPrimitive.Portal container={container}>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        className={dropdownMenuVariants().content({ className })}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

export function DropdownMenuGroup(ownProps: ComponentProps<typeof DropdownMenuPrimitive.Group>): ReactElement {
  const props = useDefaults("DropdownMenuGroup", ownProps);
  return <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

type DropdownMenuSubProps = ComponentProps<typeof DropdownMenuPrimitive.Sub>;

export function DropdownMenuSub(ownProps: DropdownMenuSubProps): ReactElement {
  const props = useDefaults<DropdownMenuSubProps & { className?: string }>("DropdownMenuSub", ownProps);
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}

export function DropdownMenuSubTrigger(
  ownProps: ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & { inset?: boolean },
): ReactElement {
  const { className, inset = false, children, ...props } = useDefaults("DropdownMenuSubTrigger", ownProps);
  const styles = dropdownMenuVariants({ inset });
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset ? "" : undefined}
      className={styles.subTrigger({ className })}
      {...props}
    >
      {children}
      <ContextGlyph name="chevron-right" className={styles.chevron()}>
        {chevronRightGlyph}
      </ContextGlyph>
    </DropdownMenuPrimitive.SubTrigger>
  );
}

export function DropdownMenuSubContent(
  ownProps: ComponentProps<typeof DropdownMenuPrimitive.SubContent>,
): ReactElement {
  const { className, collisionPadding = 8, ...props } = useDefaults("DropdownMenuSubContent", ownProps);
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      collisionPadding={collisionPadding}
      className={dropdownMenuVariants().subContent({ className })}
      {...props}
    />
  );
}
