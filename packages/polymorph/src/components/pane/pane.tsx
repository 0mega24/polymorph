import { useId } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type PaneProps = Omit<ComponentProps<"section">, "title"> & {
  /** The title line. It also names the region for screen readers. */
  title?: ReactNode;
  /** Marks the pane that has focus in a tiled layout. */
  active?: boolean;
};

/** A bordered region with an optional title line. */
export function Pane(ownProps: PaneProps): ReactElement {
  const { className, title, active = false, children, ...props } = getDefaults("Pane", ownProps);
  const titleId = useId();
  return (
    <section
      data-slot="pane"
      data-active={active ? "true" : undefined}
      aria-labelledby={title === undefined ? undefined : titleId}
      className={cn(
        "min-w-0 rounded-md border border-border p-pane outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[active=true]:border-primary",
        className,
      )}
      {...props}
    >
      {title === undefined ? null : (
        <div id={titleId} data-slot="pane-title" className="mb-2 text-xs text-muted-foreground">
          {title}
        </div>
      )}
      {children}
    </section>
  );
}
