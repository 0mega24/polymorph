import type { PresetConfig } from "./fields.ts";

// Self-hosted through Fontsource (no third-party font CDN request). Family names checked against
// each package's CSS on 2026-11-03.
type Font = { family: string; pkg: string; kind: "sans" | "serif" | "mono" };

const FONTS: Record<string, Font> = {
  inter: { family: "Inter Variable", pkg: "@fontsource-variable/inter", kind: "sans" },
  geist: { family: "Geist Variable", pkg: "@fontsource-variable/geist", kind: "sans" },
  figtree: { family: "Figtree Variable", pkg: "@fontsource-variable/figtree", kind: "sans" },
  "dm-sans": { family: "DM Sans Variable", pkg: "@fontsource-variable/dm-sans", kind: "sans" },
  manrope: { family: "Manrope Variable", pkg: "@fontsource-variable/manrope", kind: "sans" },
  "ibm-plex-sans": { family: "IBM Plex Sans Variable", pkg: "@fontsource-variable/ibm-plex-sans", kind: "sans" },
  "public-sans": { family: "Public Sans Variable", pkg: "@fontsource-variable/public-sans", kind: "sans" },
  "nunito-sans": { family: "Nunito Sans Variable", pkg: "@fontsource-variable/nunito-sans", kind: "sans" },
  outfit: { family: "Outfit Variable", pkg: "@fontsource-variable/outfit", kind: "sans" },
  "space-grotesk": { family: "Space Grotesk Variable", pkg: "@fontsource-variable/space-grotesk", kind: "sans" },
  "instrument-sans": {
    family: "Instrument Sans Variable",
    pkg: "@fontsource-variable/instrument-sans",
    kind: "sans",
  },
  "noto-sans": { family: "Noto Sans Variable", pkg: "@fontsource-variable/noto-sans", kind: "sans" },
  roboto: { family: "Roboto Variable", pkg: "@fontsource-variable/roboto", kind: "sans" },
  montserrat: { family: "Montserrat Variable", pkg: "@fontsource-variable/montserrat", kind: "sans" },
  raleway: { family: "Raleway Variable", pkg: "@fontsource-variable/raleway", kind: "sans" },
  "source-sans-3": { family: "Source Sans 3 Variable", pkg: "@fontsource-variable/source-sans-3", kind: "sans" },
  onest: { family: "Onest Variable", pkg: "@fontsource-variable/onest", kind: "sans" },
  lora: { family: "Lora Variable", pkg: "@fontsource-variable/lora", kind: "serif" },
  merriweather: { family: "Merriweather Variable", pkg: "@fontsource-variable/merriweather", kind: "serif" },
  "playfair-display": {
    family: "Playfair Display Variable",
    pkg: "@fontsource-variable/playfair-display",
    kind: "serif",
  },
  "eb-garamond": { family: "EB Garamond Variable", pkg: "@fontsource-variable/eb-garamond", kind: "serif" },
  fraunces: { family: "Fraunces Variable", pkg: "@fontsource-variable/fraunces", kind: "serif" },
  "noto-serif": { family: "Noto Serif Variable", pkg: "@fontsource-variable/noto-serif", kind: "serif" },
  "roboto-slab": { family: "Roboto Slab Variable", pkg: "@fontsource-variable/roboto-slab", kind: "serif" },
  "inter-tight": { family: "Inter Tight Variable", pkg: "@fontsource-variable/inter-tight", kind: "sans" },
  lato: { family: "Lato", pkg: "@fontsource/lato", kind: "sans" },
  "ubuntu-sans": { family: "Ubuntu Sans Variable", pkg: "@fontsource-variable/ubuntu-sans", kind: "sans" },
  "crimson-pro": { family: "Crimson Pro Variable", pkg: "@fontsource-variable/crimson-pro", kind: "serif" },
  "noto-serif-display": {
    family: "Noto Serif Display Variable",
    pkg: "@fontsource-variable/noto-serif-display",
    kind: "serif",
  },
  "instrument-serif": { family: "Instrument Serif", pkg: "@fontsource/instrument-serif", kind: "serif" },
  "geist-mono": { family: "Geist Mono Variable", pkg: "@fontsource-variable/geist-mono", kind: "mono" },
  "jetbrains-mono": { family: "JetBrains Mono Variable", pkg: "@fontsource-variable/jetbrains-mono", kind: "mono" },
  "ibm-plex-mono": { family: "IBM Plex Mono", pkg: "@fontsource/ibm-plex-mono", kind: "mono" },
  "fira-code": { family: "Fira Code Variable", pkg: "@fontsource-variable/fira-code", kind: "mono" },
  "source-code-pro": {
    family: "Source Code Pro Variable",
    pkg: "@fontsource-variable/source-code-pro",
    kind: "mono",
  },
};

const FALLBACK = {
  sans: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
  serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
};

/** CSS font-family stack for a font key. `system`/`system-mono` are the platform stacks. */
export function fontStack(key: string, kind: "sans" | "mono"): string {
  const font = FONTS[key];
  return font ? `"${font.family}", ${FALLBACK[font.kind]}` : FALLBACK[kind];
}

/** npm packages a preset's fonts need (the CLI installs and imports these). */
export function fontPackages(cfg: PresetConfig): string[] {
  const pkgs = [cfg.fontSans, cfg.fontHeading, cfg.fontMono]
    .map((key) => FONTS[key]?.pkg)
    .filter((pkg) => pkg !== undefined);
  return [...new Set(pkgs)];
}

/** The fonts each type paradigm was drawn with in the look lab (Swiss: Helvetica-like, Tufte: ET Book-like, …). */
export const LOOK_TYPE_FONTS: Record<
  Exclude<PresetConfig["type"], "default">,
  Pick<PresetConfig, "fontSans" | "fontHeading" | "fontMono">
> = {
  swiss: { fontSans: "inter-tight", fontHeading: "inherit", fontMono: "jetbrains-mono" },
  metro: { fontSans: "lato", fontHeading: "inherit", fontMono: "jetbrains-mono" },
  tufte: { fontSans: "crimson-pro", fontHeading: "inherit", fontMono: "jetbrains-mono" },
  rams: { fontSans: "inter", fontHeading: "inherit", fontMono: "jetbrains-mono" },
  wabi: { fontSans: "lato", fontHeading: "noto-serif-display", fontMono: "jetbrains-mono" },
  calm: { fontSans: "ubuntu-sans", fontHeading: "inherit", fontMono: "jetbrains-mono" },
  mono: { fontSans: "system", fontHeading: "inherit", fontMono: "jetbrains-mono" },
};
