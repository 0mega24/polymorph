"use client";

import { Direction } from "radix-ui";
import { createContext, useContext } from "react";
import type { ReactElement, ReactNode } from "react";

import { setIcons } from "../icons/app-icons.ts";
import { IconContext } from "../icons/context.ts";
import type { IconSet } from "../icons/names.ts";
import { setComponentDefaults } from "./component-defaults.ts";
import { DefaultsContext, NO_DEFAULTS } from "./defaults.ts";
import type { ComponentDefaults } from "./defaults.ts";

export type PolymorphProviderProps = {
  /**
   * Icon library adapter, e.g. `lucide` from `@omega24/polymorph/icons/lucide`. Without one, a nested provider keeps
   * the parent's set and a root provider uses the built-in glyphs.
   */
  icons?: IconSet;
  /** Text direction for Radix components. Also set `dir` on <html>. Default: the parent provider's, else `ltr`. */
  dir?: "ltr" | "rtl";
  components?: ComponentDefaults;
  children: ReactNode;
};

// True below a PolymorphProvider. The defaults object cannot tell: a provider without `components` gives NO_DEFAULTS.
const InsideProvider = createContext(false);

/** Optional: everything works without it. */
export function PolymorphProvider({ icons, dir, components, children }: PolymorphProviderProps): ReactElement {
  const parentIcons = useContext(IconContext);
  const nested = useContext(InsideProvider);
  // Only the root provider sets the app-wide defaults and icons that server-safe components read; a nested
  // provider's defaults and icons reach client components only (they read the context).
  if (!nested) {
    if (components !== undefined) {
      setComponentDefaults(components);
    }
    if (icons !== undefined) {
      setIcons(icons);
    }
  }
  return (
    <InsideProvider value>
      <Direction.Provider dir={Direction.useDirection(dir)}>
        <IconContext value={icons ?? parentIcons}>
          <DefaultsContext value={components ?? NO_DEFAULTS}>{children}</DefaultsContext>
        </IconContext>
      </Direction.Provider>
    </InsideProvider>
  );
}
