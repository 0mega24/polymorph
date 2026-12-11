import type { PresetConfig } from "./fields.ts";

export type Mode = "light" | "dark";

// Starting lightness per role; colours are then fitted to the contrast targets.
export const LIGHTNESS = {
  light: {
    background: 1,
    card: 1,
    muted: 0.97,
    foreground: 0.145,
    mutedForeground: 0.556,
    sidebar: 0.985,
    primaryNeutral: 0.205,
    primaryBrand: 0.55,
    ringNeutral: 0.708,
    ringBrand: 0.7,
    accent: 0.96,
    invertedPopover: 0.205,
  },
  dark: {
    background: 0.145,
    card: 0.205,
    muted: 0.269,
    foreground: 0.985,
    mutedForeground: 0.708,
    sidebar: 0.205,
    primaryNeutral: 0.922,
    primaryBrand: 0.7,
    ringNeutral: 0.556,
    ringBrand: 0.6,
    accent: 0.3,
    invertedPopover: 0.97,
  },
} as const;
export const DESTRUCTIVE = { light: [0.577, 0.245, 27.325], dark: [0.704, 0.191, 22.216] } as const;
// [lightness, alpha] for border and input, by mode and contrast level.
export const EDGES = {
  light: { standard: { border: [0.922, 1], input: [0.922, 1] }, high: { border: [0.8, 1], input: [0.75, 1] } },
  dark: { standard: { border: [1, 0.1], input: [1, 0.15] }, high: { border: [1, 0.25], input: [1, 0.3] } },
} as const;
export const ACCENT_OFFSET = { mono: 0, analogous: 30, complementary: 180, triadic: 120 } as const;
export const CHART_HUES: Record<PresetConfig["chart"], (hue: number) => number[]> = {
  spectrum: (hue) => [0, 72, 144, 216, 288].map((offset) => hue + offset),
  brand: (hue) => [hue, hue, hue, hue, hue],
  analogous: (hue) => [-50, -25, 0, 25, 50].map((offset) => hue + offset),
  warm: () => [25, 50, 75, 0, 340],
  cool: () => [200, 230, 260, 170, 290],
};
