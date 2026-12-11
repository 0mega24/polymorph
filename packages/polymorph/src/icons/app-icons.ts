// The app-wide icon set without React context, so parts with an icon can render in server components.
// No React import here: the react-server build has no createContext.
import { NO_ICONS } from "./names.ts";
import type { IconSet } from "./names.ts";

// App config, set once at start-up (or by the root PolymorphProvider), never per request.
let current: IconSet = NO_ICONS;

/**
 * Sets the icon set for every component, e.g. `setIcons(lucide)`. In a Next.js app call it in a module that both
 * the root layout and a client entry import, so server and client components show the same icons. The root
 * PolymorphProvider with `icons` calls it too.
 */
export function setIcons(icons: IconSet): void {
  current = icons;
}

export function getIcons(): IconSet {
  return current;
}
