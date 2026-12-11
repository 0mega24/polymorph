"use client";

import { useContext } from "react";
import type { ReactElement, ReactNode } from "react";

import { cn } from "../lib/cn.ts";
import { IconContext } from "./context.ts";
import type { IconName } from "./names.ts";

/**
 * One icon: the provider's icon for `name` when the set has one, else the built-in glyph in `children`
 * (24×24, 2px stroke). Components pass one `builtin/<name>.tsx` glyph each, so they bundle only the icons they use.
 */
export function Glyph({
  name,
  className,
  children,
}: {
  name: IconName;
  className?: string | undefined;
  children: ReactNode;
}): ReactElement {
  const Component = useContext(IconContext)[name];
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
