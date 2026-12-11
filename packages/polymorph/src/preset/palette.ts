import { fitAway, oklch, pickFg, withAlpha } from "./color.ts";
import type { Oklch } from "./color.ts";
import type { PresetConfig } from "./fields.ts";
import {
  bandColors,
  brandFillColors,
  customSurfaces,
  effectiveMode,
  hasCustomSurfaces,
  primaryTone,
  signalColors,
} from "./palette-look.ts";
import type { Mode } from "./palette-tables.ts";
import { ACCENT_OFFSET, CHART_HUES, DESTRUCTIVE, EDGES, LIGHTNESS } from "./palette-tables.ts";

export type { Mode } from "./palette-tables.ts";
export type Palette = Record<string, Oklch>;

/** Text pairs [foreground, background] that must meet the text contrast target. */
export const TEXT_PAIRS: readonly (readonly [string, string])[] = [
  ["foreground", "background"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["primary-foreground", "primary"],
  ["primary", "background"],
  ["secondary-foreground", "secondary"],
  ["muted-foreground", "muted"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["accent-foreground", "accent"],
  ["destructive-foreground", "destructive"],
  ["destructive", "background"],
  ["sidebar-foreground", "sidebar"],
  ["sidebar-primary-foreground", "sidebar-primary"],
  ["sidebar-accent-foreground", "sidebar-accent"],
  ["brand-foreground", "brand"],
  ["band-foreground", "band"],
  ["band-muted-foreground", "band"],
  ["signal", "background"],
  ["signal-foreground", "signal"],
];

/** Non-text pairs (focus ring, chart marks) that must meet the UI contrast target. */
export const UI_PAIRS: readonly (readonly [string, string])[] = [
  ["ring", "background"],
  ["chart-1", "background"],
  ["chart-2", "background"],
  ["chart-3", "background"],
  ["chart-4", "background"],
  ["chart-5", "background"],
];

export function contrastTargets(cfg: PresetConfig): { text: number; ui: number } {
  return cfg.contrast === "high" ? { text: 7, ui: 4.5 } : { text: 4.5, ui: 3 };
}

type Ctx = {
  readonly cfg: PresetConfig;
  readonly mode: Mode;
  readonly text: number;
  readonly ui: number;
  readonly lightness: (typeof LIGHTNESS)[Mode];
  readonly neutral: (lightness: number, alpha?: number) => Oklch;
  /** Readable text for a surface: whichever of near-white/near-black contrasts more, then fitted. */
  readonly textOn: (surface: Oklch) => Oklch;
};

function context(cfg: PresetConfig, mode: Mode): Ctx {
  const { text, ui } = contrastTargets(cfg);
  const neutral = (lightness: number, alpha = 1): Oklch =>
    withAlpha(oklch(lightness, cfg.neutralChroma, cfg.neutralHue), alpha);
  const lightText = neutral(0.985);
  const darkText = neutral(0.145);
  const textOn = (surface: Oklch): Oklch => fitAway(pickFg(surface, lightText, darkText), [surface], text);
  return { cfg, mode, text, ui, lightness: LIGHTNESS[mode], neutral, textOn };
}

function surfaces(ctx: Ctx): Palette {
  const { neutral, lightness, text } = ctx;
  if (hasCustomSurfaces(ctx.cfg)) {
    return customSurfaces(ctx.cfg, ctx.mode, text);
  }
  const background = neutral(lightness.background);
  const card = neutral(lightness.card);
  const muted = neutral(lightness.muted);
  const edges = EDGES[ctx.mode][ctx.cfg.contrast];
  return {
    background,
    card,
    muted,
    foreground: fitAway(neutral(lightness.foreground), [background, card, muted], text),
    mutedForeground: fitAway(neutral(lightness.mutedForeground), [background, card, muted], text),
    sidebar: neutral(lightness.sidebar),
    border: neutral(edges.border[0], edges.border[1]),
    input: neutral(edges.input[0], edges.input[1]),
  };
}

function brandColors(ctx: Ctx, background: Oklch): Palette {
  const { cfg, lightness, neutral, text } = ctx;
  const neutralBrand = cfg.brandChroma === 0;
  // Brand surfaces are also used as text on the page background, so their foreground sits on the
  // background's side and the surface moves away from both. Picking by best contrast can put the
  // two references on opposite sides (e.g. bright greens) and leave no room to fit.
  const customPage = cfg.bgTone !== "auto" || cfg.bgChroma !== "auto";
  const onBrand = customPage ? background : neutral(ctx.mode === "dark" ? 0.145 : 0.985);
  const tone = primaryTone(cfg, ctx.mode);
  const primary = neutralBrand
    ? neutral(cfg.primaryTone === "auto" ? lightness.primaryNeutral : tone)
    : oklch(tone, cfg.brandChroma, cfg.brandHue);
  const ring = neutralBrand
    ? neutral(lightness.ringNeutral)
    : oklch(lightness.ringBrand, cfg.brandChroma * 0.8, cfg.brandHue);
  const [dl, dc, dh] = DESTRUCTIVE[ctx.mode];
  return {
    primary: fitAway(primary, [onBrand, background], text),
    onBrand,
    destructive: fitAway(oklch(dl, dc, dh), [onBrand, background], text),
    ring: fitAway(ring, [background], ctx.ui),
  };
}

function accentColor(ctx: Ctx, muted: Oklch): Oklch {
  const { cfg } = ctx;
  if (cfg.accent === "mono" || cfg.brandChroma === 0) {
    return muted;
  }
  return oklch(ctx.lightness.accent, Math.min(cfg.brandChroma, 0.05), cfg.brandHue + ACCENT_OFFSET[cfg.accent]);
}

function chartColors(ctx: Ctx, background: Oklch): Palette {
  const { cfg } = ctx;
  const brand = cfg.chart === "brand";
  const startL = brand ? [0.75, 0.65, 0.55, 0.45, 0.35] : [0.6, 0.6, 0.6, 0.6, 0.6];
  const hues = CHART_HUES[cfg.chart](cfg.brandHue);
  return Object.fromEntries(
    hues.map((hue, i) => {
      const base = startL[i] ?? 0.6;
      const lightness = ctx.mode === "dark" ? 1.1 - base : base;
      const color = oklch(lightness, brand ? cfg.brandChroma : 0.17, hue);
      return [`chart-${i + 1}`, fitAway(color, [background], ctx.ui)];
    }),
  );
}

/** Solid popover (used for contrast) and the colour actually written (maybe translucent). */
function popoverColors(ctx: Ctx, card: Oklch): { solid: Oklch; shown: Oklch } {
  const { surface } = ctx.cfg;
  const solid = surface.startsWith("inverted") ? ctx.neutral(ctx.lightness.invertedPopover) : card;
  return { solid, shown: surface.endsWith("translucent") ? withAlpha(solid, 0.8) : solid };
}

const required = (colors: Palette, key: string): Oklch => {
  const color = colors[key];
  if (!color) {
    throw new Error(`Palette is missing ${key}`);
  }
  return color;
};

export function palette(cfg: PresetConfig, requested: Mode): Palette {
  const mode = effectiveMode(cfg, requested);
  const ctx = context(cfg, mode);
  const base = surfaces(ctx);
  const background = required(base, "background");
  const card = required(base, "card");
  const muted = required(base, "muted");
  const sidebar = required(base, "sidebar");
  const brand = brandColors(ctx, background);
  const accent = accentColor(ctx, muted);
  const popover = popoverColors(ctx, card);
  const look = {
    cfg,
    mode,
    text: ctx.text,
    background,
    foreground: required(base, "foreground"),
    onBrand: required(brand, "onBrand"),
    destructive: required(brand, "destructive"),
  };
  return {
    background,
    foreground: required(base, "foreground"),
    card,
    "card-foreground": required(base, "foreground"),
    popover: popover.shown,
    "popover-foreground": ctx.textOn(popover.solid),
    primary: required(brand, "primary"),
    "primary-foreground": required(brand, "onBrand"),
    secondary: muted,
    "secondary-foreground": ctx.textOn(muted),
    muted,
    "muted-foreground": required(base, "mutedForeground"),
    accent,
    "accent-foreground": ctx.textOn(accent),
    destructive: required(brand, "destructive"),
    "destructive-foreground": required(brand, "onBrand"),
    border: required(base, "border"),
    input: required(base, "input"),
    ring: required(brand, "ring"),
    ...chartColors(ctx, background),
    sidebar,
    "sidebar-foreground": ctx.textOn(sidebar),
    "sidebar-primary": required(brand, "primary"),
    "sidebar-primary-foreground": required(brand, "onBrand"),
    "sidebar-accent": muted,
    "sidebar-accent-foreground": ctx.textOn(muted),
    "sidebar-border": required(base, "border"),
    "sidebar-ring": required(brand, "ring"),
    ...brandFillColors(look),
    ...bandColors(look),
    ...signalColors(look),
  };
}
