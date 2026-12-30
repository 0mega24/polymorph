// The theme of the app is one preset code: in the address, so a link carries it, and in the browser for the next visit.
import { applyPreset, decode, DEFAULT_CONFIG, encode, isPresetCode } from "@omega24/polymorph/preset";
import type { PresetConfig } from "@omega24/polymorph/preset";

import { saved } from "./saved.ts";

const DEFAULT_CODE = encode(DEFAULT_CONFIG);

const store = saved("atlas-theme", (stored) =>
  typeof stored === "string" && isPresetCode(stored) ? stored : DEFAULT_CODE,
);

export const useThemeCode = store.use;

export const themeConfig = (code: string): PresetConfig => decode(code) ?? DEFAULT_CONFIG;

export function themeLink(code: string): string {
  const url = new URL(globalThis.location.href);
  url.searchParams.set("theme", code);
  return url.href;
}

export function setTheme(code: string): void {
  applyPreset(code);
  store.set(code);
  globalThis.history.replaceState(null, "", themeLink(code));
}

/** At start-up: the theme of the link wins over the one of the last visit. */
export function startTheme(): void {
  const linked = new URL(globalThis.location.href).searchParams.get("theme");
  if (linked !== null && isPresetCode(linked)) {
    setTheme(linked);
  } else if (store.get() !== DEFAULT_CODE) {
    setTheme(store.get());
  }
}
