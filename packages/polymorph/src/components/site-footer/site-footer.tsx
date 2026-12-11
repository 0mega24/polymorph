import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

/** Page footer: a rule on top, content wraps on narrow screens. */
export function SiteFooter(ownProps: ComponentProps<"footer">): ReactElement {
  const { className, ...props } = getDefaults("SiteFooter", ownProps);
  return (
    <footer
      data-slot="site-footer"
      className={cn(
        "flex flex-wrap items-start justify-between gap-x-8 gap-y-4 border-t px-4 py-8 text-sm text-muted-foreground medium:px-6",
        // Footer links are short words: give each one the 24px (mouse) or 44px (touch) tap area.
        "[&_a]:hit-area",
        className,
      )}
      {...props}
    />
  );
}
