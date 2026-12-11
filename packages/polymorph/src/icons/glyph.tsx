import type { ReactElement, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { getIcons } from "./app-icons.ts";
import type { IconName, IconSet } from "./names.ts";

export type GlyphProps = {
  name: IconName;
  className?: string | undefined;
  children: ReactNode;
  icons?: IconSet | undefined;
};

/**
 * One icon: the set's icon for `name` when the set has one, else the built-in glyph in `children`
 * (24×24, 2px stroke). Components pass one `builtin/<name>.tsx` glyph each, so they bundle only the icons they use.
 * `icons` defaults to the app-wide set from `setIcons`, so it is server-safe (client parts use ContextGlyph).
 */
export function Glyph({ name, className, children, icons = getIcons() }: GlyphProps): ReactElement {
  const Component = icons[name];
  const classes = cn("size-[1em] shrink-0", className);
  return Component ? (
    <Component aria-hidden="true" className={classes} />
  ) : (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={classes}
    >
      {children}
    </svg>
  );
}
