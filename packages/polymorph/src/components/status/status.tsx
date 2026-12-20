import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { statusBase, statusDot, statusStates } from "./status.styles.ts";

export type StatusProps = Omit<ComponentProps<"span">, "children"> & {
  state: keyof typeof statusStates;
  /** Show only the dot; the word stays for screen readers. */
  iconOnly?: boolean;
  /** The word that says the state. Required: colour and shape alone are not enough. */
  children: ReactNode;
};

/** A calm status dot with a word, for service, VM and host rows. Server-component safe. */
export function Status(ownProps: StatusProps): ReactElement {
  const { className, state, iconOnly = false, children, ...props } = getDefaults("Status", ownProps);
  return (
    <span data-slot="status" data-state={state} className={cn(statusBase, className)} {...props}>
      <span data-slot="status-dot" aria-hidden="true" className={cn(statusDot, statusStates[state])} />
      {/* self-baseline: the word, not the empty dot, sets the baseline, so Status lines up with text nearby. */}
      <span data-slot="status-label" className={iconOnly ? "sr-only" : "self-baseline"}>
        {children}
      </span>
    </span>
  );
}
