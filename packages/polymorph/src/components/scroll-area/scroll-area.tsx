import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { scrollAreaBase, scrollAreaOrientation } from "./scroll-area.styles.ts";

export type ScrollAreaProps = ComponentProps<"div"> & {
  /** Which way it scrolls. Default `vertical`. */
  orientation?: keyof typeof scrollAreaOrientation;
};

/**
 * A box that scrolls with a thin scrollbar and takes keyboard focus, so keys can scroll it.
 * Give it a name: `aria-label` or `aria-labelledby`, and a size (e.g. `h-64`) with `className`.
 */
export function ScrollArea(ownProps: ScrollAreaProps): ReactElement {
  const { className, orientation = "vertical", ...props } = getDefaults("ScrollArea", ownProps);
  return (
    <div
      data-slot="scroll-area"
      data-orientation={orientation}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an overridable default, not a fixed role
      role="region"
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- keyboards need focus to scroll it
      tabIndex={0}
      className={cn(scrollAreaBase, scrollAreaOrientation[orientation], className)}
      {...props}
    />
  );
}
