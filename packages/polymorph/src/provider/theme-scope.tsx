import type { ComponentProps, ReactElement } from "react";

import { decode } from "../preset/codec.ts";
import { toCss } from "../preset/css.ts";
import { presetSelector } from "../preset/preset-selector.ts";
import { StaticThemeScope } from "./static-theme-scope.tsx";

export type ThemeScopeProps = ComponentProps<"div"> & {
  preset: string;
  /** Reading or task progress, 0 to 100. The Calm shape draws it as the line at the top (`--pm-progress`, default 0). */
  progress?: number;
};

/**
 * Themes everything inside it with a preset code. Works in server components and SSR: the CSS is
 * rendered as a React 19 <style> that is hoisted to <head> and de-duplicated per code.
 * Fonts aren't loaded here; use `polymorph apply` for presets with custom fonts.
 * In a client bundle with fixed codes, StaticThemeScope leaves the preset engine out.
 */
export function ThemeScope({ preset, ...props }: ThemeScopeProps): ReactElement {
  const cfg = decode(preset);
  if (!cfg) {
    throw new Error(`Invalid Polymorph preset code: ${preset}`);
  }
  return <StaticThemeScope preset={preset} css={toCss(cfg, presetSelector(preset))} {...props} />;
}
