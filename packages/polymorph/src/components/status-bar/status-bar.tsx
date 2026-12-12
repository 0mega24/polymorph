import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";

/** One line of chips, tabs and hints, like a tmux status line. */
export function StatusBar(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("StatusBar", ownProps);
  return (
    <div
      data-slot="status-bar"
      className={cn("flex items-center gap-3 overflow-x-auto bg-muted text-sm whitespace-nowrap", className)}
      {...props}
    />
  );
}

export function StatusBarChip(ownProps: ComponentProps<"span">): ReactElement {
  const { className, ...props } = getDefaults("StatusBarChip", ownProps);
  return (
    <span
      data-slot="status-bar-chip"
      className={cn("bg-primary px-2 py-1 font-medium text-primary-foreground", className)}
      {...props}
    />
  );
}

export type StatusBarTabsProps = ComponentProps<"nav"> & {
  /** The landmark's name (e.g. "Sections"). */
  "aria-label": string;
};

export function StatusBarTabs(ownProps: StatusBarTabsProps): ReactElement {
  const { className, ...props } = getDefaults("StatusBarTabs", ownProps);
  return <nav data-slot="status-bar-tabs" className={cn("flex items-center", className)} {...props} />;
}

export type StatusBarTabProps = ComponentProps<"a"> & {
  /** Marks the tab of the page you are on. */
  current?: boolean;
  asChild?: boolean;
};

export function StatusBarTab(ownProps: StatusBarTabProps): ReactElement {
  const { className, current = false, asChild = false, ...props } = getDefaults("StatusBarTab", ownProps);
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="status-bar-tab"
      aria-current={current ? "page" : undefined}
      className={cn(
        "inline-flex items-center px-2 py-1 text-muted-foreground no-underline transition-colors hover:text-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground pointer-coarse:min-h-11",
        className,
      )}
      {...props}
    />
  );
}

export function StatusBarHints(ownProps: ComponentProps<"span">): ReactElement {
  const { className, ...props } = getDefaults("StatusBarHints", ownProps);
  return (
    <span data-slot="status-bar-hints" className={cn("ms-auto pe-2 text-muted-foreground", className)} {...props} />
  );
}
