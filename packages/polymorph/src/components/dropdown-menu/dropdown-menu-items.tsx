"use client";

import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { checkGlyph } from "../../icons/builtin/check.tsx";
import { circleGlyph } from "../../icons/builtin/circle.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { dropdownMenuVariants } from "./dropdown-menu.styles.ts";

export type DropdownMenuItemProps = ComponentProps<typeof DropdownMenuPrimitive.Item> &
  VariantProps<typeof dropdownMenuVariants>;

export function DropdownMenuItem(ownProps: DropdownMenuItemProps): ReactElement {
  const { className, inset = false, variant = "default", ...props } = useDefaults("DropdownMenuItem", ownProps);
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset ? "" : undefined}
      data-variant={variant}
      className={dropdownMenuVariants({ inset, variant }).item({ className })}
      {...props}
    />
  );
}

export function DropdownMenuCheckboxItem(
  ownProps: ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>,
): ReactElement {
  const { className, children, ...props } = useDefaults("DropdownMenuCheckboxItem", ownProps);
  const styles = dropdownMenuVariants();
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={styles.option({ className })}
      {...props}
    >
      <span className={styles.indicator()}>
        <DropdownMenuPrimitive.ItemIndicator>
          <ContextGlyph name="check" className="size-4">
            {checkGlyph}
          </ContextGlyph>
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

export function DropdownMenuRadioGroup(
  ownProps: ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>,
): ReactElement {
  const props = useDefaults("DropdownMenuRadioGroup", ownProps);
  return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

export function DropdownMenuRadioItem(ownProps: ComponentProps<typeof DropdownMenuPrimitive.RadioItem>): ReactElement {
  const { className, children, ...props } = useDefaults("DropdownMenuRadioItem", ownProps);
  const styles = dropdownMenuVariants();
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={styles.option({ className })}
      {...props}
    >
      <span className={styles.indicator()}>
        <DropdownMenuPrimitive.ItemIndicator>
          <ContextGlyph name="circle" className="size-2 fill-current">
            {circleGlyph}
          </ContextGlyph>
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

export function DropdownMenuLabel(
  ownProps: ComponentProps<typeof DropdownMenuPrimitive.Label> & { inset?: boolean },
): ReactElement {
  const { className, inset = false, ...props } = useDefaults("DropdownMenuLabel", ownProps);
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset ? "" : undefined}
      className={dropdownMenuVariants({ inset }).label({ className })}
      {...props}
    />
  );
}

export function DropdownMenuSeparator(ownProps: ComponentProps<typeof DropdownMenuPrimitive.Separator>): ReactElement {
  const { className, ...props } = useDefaults("DropdownMenuSeparator", ownProps);
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={dropdownMenuVariants().separator({ className })}
      {...props}
    />
  );
}

/** Keyboard shortcut hint. Hidden on touch screens, where there is no keyboard to press it on. */
export function DropdownMenuShortcut(ownProps: ComponentProps<"span">): ReactElement {
  const { className, ...props } = useDefaults("DropdownMenuShortcut", ownProps);
  return (
    <span data-slot="dropdown-menu-shortcut" className={dropdownMenuVariants().shortcut({ className })} {...props} />
  );
}
