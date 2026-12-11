import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

/** Name the scroll region: `aria-label` (e.g. "Install command") or `aria-labelledby`. */
export type CodeBlockProps = ComponentProps<"pre"> & ({ "aria-label": string } | { "aria-labelledby": string });

/**
 * Preformatted code. Scrolls sideways inside itself (a keyboard-focusable, named region) so a long line never
 * widens the page.
 */
export function CodeBlock(ownProps: CodeBlockProps): ReactElement {
  const { className, children, ...props } = getDefaults("CodeBlock", ownProps);
  return (
    <pre
      data-slot="code-block"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- the <pre> itself scrolls; a wrapper would change the layout
      role="region"
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrollable region must be keyboard reachable
      tabIndex={0}
      className={cn(
        "max-w-full overflow-x-auto rounded-control bg-foreground/6 px-4 py-3 font-mono text-sm leading-relaxed outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    >
      <code>{children}</code>
    </pre>
  );
}
