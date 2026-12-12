import type { JSXElementConstructor } from "react";

/** The icons components ask for. Adapters map these to a real icon library. */
export const ICON_NAMES = [
  "check",
  "chevron-down",
  "chevron-up",
  "chevron-left",
  "chevron-right",
  "close",
  "minus",
  "plus",
  "circle",
  "search",
  "more-horizontal",
  "more-vertical",
  "loader",
  "grip-vertical",
  "panel-left",
  "arrow-left",
  "arrow-right",
  "copy",
  "external-link",
  "calendar",
  "info",
  "warning",
  "error",
  "success",
  "menu",
  "eye",
  "eye-off",
] as const;

export type IconName = (typeof ICON_NAMES)[number];
// JSXElementConstructor rather than ComponentType: some libraries type `defaultProps`/`children` in ways ComponentType rejects.
export type IconComponent = JSXElementConstructor<{ className?: string; "aria-hidden"?: boolean | "true" }>;
/** Partial sets are fine: missing names fall back to Polymorph's built-in glyphs. */
export type IconSet = Partial<Record<IconName, IconComponent>>;

export const createIconSet = (set: IconSet): IconSet => set;

export const NO_ICONS: IconSet = {};
