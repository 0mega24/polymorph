import { useLayoutEffect } from "react";
import type { ReactElement } from "react";

/** Radix portals without a `container` land in <body>, outside the scope div: give body the same preset and mode. */
export function ThemeBody({ preset, mode }: { preset: string; mode: string }): ReactElement | null {
  useLayoutEffect(() => {
    document.body.dataset["pmPreset"] = preset;
    document.body.classList.remove("light", "dark");
    document.body.classList.add(mode);
  }, [preset, mode]);
  return null;
}
