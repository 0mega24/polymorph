"use client";

import type { ComponentProps, MouseEvent, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Button } from "../button/button.tsx";
import type { ButtonProps } from "../button/button.tsx";
import { Input } from "../input/input.tsx";
import { Textarea } from "../textarea/textarea.tsx";
import { inputGroupAddonVariants, inputGroupButtonVariants, inputGroupVariants } from "./input-group.styles.ts";

export type InputGroupProps = ComponentProps<"fieldset">;

/** One bordered field made of a control plus addons (icons, text, buttons) on any side. */
export function InputGroup(ownProps: InputGroupProps): ReactElement {
  const { className, ...props } = useDefaults("InputGroup", ownProps);
  return <fieldset data-slot="input-group" className={inputGroupVariants({ className })} {...props} />;
}

export type InputGroupAddonProps = ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>;

/** Clicking the addon (outside its buttons) focuses the group's control, as if it were part of the field. */
function focusControl(event: MouseEvent<HTMLDivElement>): void {
  if (event.target instanceof Element && event.target.closest("button") !== null) {
    return;
  }
  event.currentTarget.parentElement?.querySelector<HTMLElement>("input, textarea")?.focus();
}

export function InputGroupAddon(ownProps: InputGroupAddonProps): ReactElement {
  const { className, align = "inline-start", ...props } = useDefaults("InputGroupAddon", ownProps);
  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- pointer shortcut only; keyboard users tab to the control itself
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={inputGroupAddonVariants({ align, className })}
      onClick={focusControl}
      {...props}
    />
  );
}

export type InputGroupButtonProps = Omit<ButtonProps, "size"> & VariantProps<typeof inputGroupButtonVariants>;

export function InputGroupButton(ownProps: InputGroupButtonProps): ReactElement {
  const {
    className,
    type = "button",
    variant = "ghost",
    size = "xs",
    ...props
  } = useDefaults("InputGroupButton", ownProps);
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={inputGroupButtonVariants({ size, className })}
      {...props}
    />
  );
}

export type InputGroupTextProps = ComponentProps<"span">;

export function InputGroupText(ownProps: InputGroupTextProps): ReactElement {
  const { className, ...props } = useDefaults("InputGroupText", ownProps);
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export type InputGroupInputProps = ComponentProps<typeof Input>;

/** 34px + the group's border = the 36px of a plain Input; 44px on touch. */
export function InputGroupInput(ownProps: InputGroupInputProps): ReactElement {
  const { className, ...props } = useDefaults("InputGroupInput", ownProps);
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "h-8.5 flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

export type InputGroupTextareaProps = ComponentProps<typeof Textarea>;

export function InputGroupTextarea(ownProps: InputGroupTextareaProps): ReactElement {
  const { className, ...props } = useDefaults("InputGroupTextarea", ownProps);
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}
