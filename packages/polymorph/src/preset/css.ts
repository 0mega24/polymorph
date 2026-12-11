import { encode } from "./codec.ts";
import { format } from "./color.ts";
import type { PresetConfig } from "./fields.ts";
import { fontStack } from "./fonts.ts";
import { hasLookColor } from "./palette-look.ts";
import { palette } from "./palette.ts";
import type { Palette } from "./palette.ts";
import { shapeRules, shapeVars } from "./shape.ts";
import { typeVars } from "./type.ts";

// Per-style values that aren't separate preset fields.
const STYLE_VARS: Record<PresetConfig["style"], Record<string, string>> = {
  studio: { "heading-weight": "600", "heading-tracking": "-0.015em", "control-weight": "500" },
  soft: { "heading-weight": "500", "heading-tracking": "0em", "control-weight": "500" },
  crisp: { "heading-weight": "650", "heading-tracking": "-0.025em", "control-weight": "500" },
  editorial: { "heading-weight": "400", "heading-tracking": "-0.01em", "control-weight": "500" },
  bold: { "heading-weight": "750", "heading-tracking": "-0.03em", "control-weight": "600" },
};
const DENSITY = { auto: 1, compact: 0.875, default: 1, comfortable: 1.125 } as const;
const SHADOW = { none: 0, subtle: 0.5, default: 1, strong: 1.6 } as const;
const MOTION = { none: 0, reduced: 0.5, default: 1, expressive: 1.4 } as const;

const block = (selector: string, vars: [string, string][], indent = "") =>
  `${indent}${selector} {\n${vars.map(([name, value]) => `${indent}  --${name}: ${value};`).join("\n")}\n${indent}}`;

/** `--band*`, `--brand*` and `--signal*` are only written for a look: otherwise theme.css falls back to foreground and destructive. */
const colorVars = (colors: Palette, look: boolean): [string, string][] =>
  Object.entries(colors)
    .filter(([name]) => look || !/^(?:band|brand|signal)/u.test(name))
    .map(([name, color]) => [name, format(color)]);

/** Later entries replace earlier ones with the same name, so `type` beats `style` and `shape` beats `radius`. */
const merge = (vars: [string, string][]): [string, string][] => [...new Map(vars)];

/**
 * The CSS for a preset: theme parameters and shadcn-named colour variables, light and dark.
 * Pure: the same config always gives byte-identical output.
 * Dark applies with `.dark`, or by system preference unless `.light` is set.
 */
export function toCss(cfg: PresetConfig, selector = ":root"): string {
  const root = selector === ":root";
  const darkSel = root ? ":root.dark" : `${selector}.dark, .dark ${selector}`;
  const systemDarkSel = root
    ? ":root:not(.light)"
    : `:root:not(.light) ${selector}:not(.light), ${selector}:root:not(.light)`;
  const blur = cfg.surface.includes("translucent") ? "12px" : "0px";

  const params: [string, string][] = [
    ["radius", `${cfg.radius}rem`],
    ["pm-density", String(DENSITY[cfg.density])],
    ["pm-font-scale", String(cfg.fontScale)],
    ["pm-border-width", `${cfg.border}px`],
    ["pm-shadow-strength", String(SHADOW[cfg.shadow])],
    ["pm-motion", String(MOTION[cfg.motion])],
    ["pm-surface-blur", blur],
    ["pm-font-sans", fontStack(cfg.fontSans, "sans")],
    ["pm-font-heading", cfg.fontHeading === "inherit" ? "var(--pm-font-sans)" : fontStack(cfg.fontHeading, "sans")],
    ["pm-font-mono", fontStack(cfg.fontMono, "mono")],
    ...Object.entries(STYLE_VARS[cfg.style]).map(([name, value]): [string, string] => [`pm-${name}`, value]),
    ...typeVars(cfg.type),
    ...shapeVars(cfg.shape),
  ];
  const look = hasLookColor(cfg);
  const dark = colorVars(palette(cfg, "dark"), look);
  const light = colorVars(palette(cfg, "light"), look);

  return [
    `/* Polymorph preset ${encode(cfg)}. Generated: change the preset code, not this file. */`,
    block(selector, merge([...params, ...light])),
    ...(cfg.density === "auto"
      ? [`@media (pointer: coarse) {\n${block(selector, [["pm-density", "1.125"]], "  ")}\n}`]
      : []),
    block(darkSel, dark),
    `@media (prefers-color-scheme: dark) {\n${block(systemDarkSel, dark, "  ")}\n}`,
    ...shapeRules(cfg.shape, selector),
    "",
  ].join("\n\n");
}
