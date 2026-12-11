import type { PresetConfig } from "./fields.ts";

export type ShapeName = Exclude<PresetConfig["shape"], "default">;

// Values copied from the look lab's SHAPE section. `radius` replaces the preset's own `--radius`.
type Vars = Record<string, string>;
const PLAIN = {
  "alt-surface": "transparent",
  "alt-foreground": "var(--foreground)",
  "alt-muted": "var(--muted-foreground)",
};
const BAND = {
  "alt-surface": "var(--band, var(--foreground))",
  "alt-foreground": "var(--band-foreground, var(--background))",
  "alt-muted": "var(--band-muted-foreground, color-mix(in oklch, var(--background) 68%, var(--foreground)))",
};
// Every look shape: flat cards, and outline buttons that are transparent with a currentColor border on any section.
const FLAT = { shadow: "0 0 #0000", "outline-border": "currentColor", "outline-surface": "transparent" };
const SQUARE = { ...FLAT, radius: "0rem", control: "0px", chip: "0px", marker: "0px" };
const ROUND = { ...FLAT, marker: "50%" };
const PANEL = {
  "alt-surface": "var(--card)",
  "alt-foreground": "var(--foreground)",
  "alt-muted": "var(--muted-foreground)",
};

export const SHAPE_VARS: Record<ShapeName, Vars> = {
  swiss: {
    ...SQUARE,
    ...BAND,
    "alt-button": "var(--band-foreground, var(--background))",
    "alt-button-foreground": "var(--band, var(--foreground))",
    surface: "transparent",
    border: "0px",
    rule: "2px",
    "rule-color": "currentColor",
    padding: "1rem 0 0",
    gutter: "2.25rem",
    rail: "10.625rem",
    scale: "1.1",
    line: "1.5px",
    wrap: "80rem",
  },
  metro: {
    ...SQUARE,
    "alt-surface": "var(--brand, var(--primary))",
    "alt-foreground": "var(--brand-foreground, var(--primary-foreground))",
    "alt-muted":
      "color-mix(in oklch, var(--brand-foreground, var(--primary-foreground)) 74%, var(--brand, var(--primary)))",
    "alt-button": "var(--brand-foreground, var(--primary-foreground))",
    "alt-button-foreground": "var(--brand, var(--primary))",
    surface: "color-mix(in oklch, currentColor 7%, transparent)",
    border: "0px",
    rule: "0px",
    padding: "1.375rem",
    gutter: "0.375rem",
    scale: "1.12",
    line: "2px",
    feature: "-2px",
  },
  tufte: {
    ...SQUARE,
    ...PLAIN,
    surface: "transparent",
    border: "0px",
    rule: "1px",
    padding: "0.875rem 0 0",
    gutter: "2.125rem",
    scale: "0.86",
    line: "1px",
    wrap: "73.75rem",
    feature: "6px",
  },
  rams: {
    radius: "0.875rem",
    control: "9999px",
    chip: "9999px",
    ...ROUND,
    ...PANEL,
    surface: "var(--card)",
    border: "1px",
    rule: "0px",
    padding: "1.375rem",
    gutter: "0.875rem",
    line: "1.5px",
    feature: "-2px",
  },
  wabi: {
    radius: "0.125rem",
    control: "0.125rem",
    chip: "0.125rem",
    ...ROUND,
    "alt-surface": "color-mix(in oklch, var(--primary) 13%, var(--background))",
    "alt-foreground": "var(--foreground)",
    "alt-muted": "var(--muted-foreground)",
    surface: "transparent",
    border: "0px",
    rule: "0px",
    padding: "0 0 0 1.125rem",
    gutter: "clamp(1.75rem, 4cqi, 3.5rem)",
    section: "clamp(3.5rem, 10cqi, 9.375rem)",
    scale: "0.92",
    line: "1.5px",
    wrap: "70rem",
    feature: "14px",
  },
  calm: {
    radius: "0.5rem",
    control: "0.5rem",
    chip: "9999px",
    ...ROUND,
    ...PLAIN,
    surface: "transparent",
    border: "0px",
    rule: "0px",
    padding: "0px",
    gutter: "2.75rem",
    section: "clamp(3.5rem, 9cqi, 8.5rem)",
    scale: "0.72",
    h2scale: "0.78",
    line: "1.5px",
  },
};

// Short keys above → contract variable names.
export const NAMES: Record<string, string> = {
  radius: "radius",
  control: "pm-control-radius",
  marker: "pm-marker-radius",
  surface: "pm-card-surface",
  border: "pm-card-border-width",
  rule: "pm-card-rule-width",
  padding: "pm-card-padding",
  gutter: "pm-gutter",
  section: "pm-section-space",
  rail: "pm-rail-width",
  "alt-surface": "pm-alt-surface",
  "alt-foreground": "pm-alt-foreground",
  "alt-muted": "pm-alt-muted-foreground",
  scale: "pm-heading-scale",
  h2scale: "pm-h2-scale",
  chip: "pm-chip-radius",
  shadow: "pm-card-shadow",
  "rule-color": "pm-card-rule-color",
  "outline-border": "pm-outline-border",
  "outline-surface": "pm-outline-surface",
  "alt-button": "pm-alt-button",
  "alt-button-foreground": "pm-alt-button-foreground",
  line: "pm-button-line",
  wrap: "pm-wrap-width",
  feature: "pm-feature-offset",
};
