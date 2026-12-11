import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

type AlwaysShow = {
  /** Keep it visible on touch screens, where shortcut hints are hidden by default. */
  alwaysShow?: boolean;
};

export type KbdProps = ComponentProps<"kbd"> & AlwaysShow;

/** A keyboard key or shortcut hint. Hidden on touch screens unless `alwaysShow`. */
export function Kbd(ownProps: KbdProps): ReactElement {
  const { className, alwaysShow = false, ...props } = getDefaults("Kbd", ownProps);
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-control bg-muted px-1",
        "font-sans text-xs font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3",
        !alwaysShow && "pointer-coarse:hidden",
        className,
      )}
      {...props}
    />
  );
}

export type KbdGroupProps = ComponentProps<"kbd"> & AlwaysShow;

/** A key combination, e.g. Ctrl + K. Hidden on touch screens unless `alwaysShow`, which also shows its keys. */
export function KbdGroup(ownProps: KbdGroupProps): ReactElement {
  const { className, alwaysShow = false, ...props } = getDefaults("KbdGroup", ownProps);
  return (
    <kbd
      data-slot="kbd-group"
      className={cn(
        "inline-flex items-center gap-1",
        alwaysShow ? "pointer-coarse:[&_[data-slot=kbd]]:inline-flex" : "pointer-coarse:hidden",
        className,
      )}
      {...props}
    />
  );
}
