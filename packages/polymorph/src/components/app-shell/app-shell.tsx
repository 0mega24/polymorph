import type { ComponentProps, ReactElement, ReactNode } from "react";

import { Slot, Slottable } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";
import { appShellVariants } from "./app-shell.styles.ts";

const styles = appShellVariants();

/** Page frame: bottom tab bar on phones, icon rail on tablets, sidebar on laptops, plus an inspector column at 1440p/4K. */
export function AppShell(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("AppShell", ownProps);
  return <div data-slot="app-shell" className={styles.root({ className })} {...props} />;
}

export function AppShellHeader(ownProps: ComponentProps<"header">): ReactElement {
  const { className, ...props } = getDefaults("AppShellHeader", ownProps);
  return <header data-slot="app-shell-header" className={styles.header({ className })} {...props} />;
}

export function AppShellMain(ownProps: ComponentProps<"main">): ReactElement {
  const { className, ...props } = getDefaults("AppShellMain", ownProps);
  return <main data-slot="app-shell-main" className={styles.main({ className })} {...props} />;
}

export type AppShellNavProps = ComponentProps<"nav"> & {
  /** Accessible name of the navigation landmark. */
  label?: string;
};

export function AppShellNav(ownProps: AppShellNavProps): ReactElement {
  const { className, label = "Main", ...props } = getDefaults("AppShellNav", ownProps);
  return <nav data-slot="app-shell-nav" aria-label={label} className={styles.nav({ className })} {...props} />;
}

export type AppShellNavItemProps = ComponentProps<"a"> & {
  icon: ReactNode;
  /** Marks the current page (aria-current="page"). */
  active?: boolean;
  /** Render the child element (e.g. a router link) instead of an `<a>`. */
  asChild?: boolean;
};

export function AppShellNavItem(ownProps: AppShellNavItemProps): ReactElement {
  const {
    className,
    icon,
    active = false,
    asChild = false,
    children,
    ...props
  } = getDefaults("AppShellNavItem", ownProps);
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="app-shell-nav-item"
      aria-current={active ? "page" : undefined}
      className={styles.navItem({ className })}
      {...props}
    >
      <span aria-hidden="true" className={styles.navIcon()}>
        {icon}
      </span>
      <Slottable>{children}</Slottable>
    </Comp>
  );
}

/** Inspector column, shown at the `wide` size class (1440p, 4K). Make its content reachable another way on smaller screens. */
export function AppShellAside(ownProps: ComponentProps<"aside">): ReactElement {
  const { className, ...props } = getDefaults("AppShellAside", ownProps);
  return <aside data-slot="app-shell-aside" className={styles.aside({ className })} {...props} />;
}
