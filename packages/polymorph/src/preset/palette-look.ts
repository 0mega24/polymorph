import { contrast, fitAway, oklch, pickFg, withAlpha } from "./color.ts";
import type { Oklch } from "./color.ts";
import type { PresetConfig } from "./fields.ts";
import type { Mode } from "./palette-tables.ts";
import { DESTRUCTIVE, LIGHTNESS } from "./palette-tables.ts";

// Version "b" colour: tinted or dark-only backgrounds, brand-tinted text, an inverted "band" and a "signal" colour.

export const hasCustomSurfaces = (cfg: PresetConfig): boolean =>
  cfg.bgTone !== "auto" ||
  cfg.bgChroma !== "auto" ||
  cfg.inkTone !== "auto" ||
  cfg.inkChroma !== "auto" ||
  cfg.inkHue !== "auto";

/** True when any colour field of version b is set, i.e. when `--band*` and `--signal*` get written. */
export const hasLookColor = (cfg: PresetConfig): boolean =>
  hasCustomSurfaces(cfg) ||
  cfg.scheme !== "both" ||
  cfg.primaryTone !== "auto" ||
  cfg.band !== "ink" ||
  cfg.signalHue !== "auto";

/** `light` and `dark` lock the palette to one mode; `both` follows the requested one. */
export const effectiveMode = (cfg: PresetConfig, mode: Mode): Mode => (cfg.scheme === "both" ? mode : cfg.scheme);

/** Which mode the custom background/text lightness was drawn for (a light page has dark text). */
function drawnFor(cfg: PresetConfig): Mode | undefined {
  if (cfg.bgTone !== "auto") {
    return cfg.bgTone > 0.55 ? "light" : "dark";
  }
  if (cfg.inkTone !== "auto") {
    return cfg.inkTone < 0.55 ? "light" : "dark";
  }
  return undefined;
}

/** A lightness the preset sets, used only in the mode it was drawn for (unless the scheme is locked). */
function setTone(cfg: PresetConfig, mode: Mode, tone: "auto" | number): number | undefined {
  const drawn = drawnFor(cfg);
  const skip = cfg.scheme === "both" && drawn !== undefined && drawn !== mode;
  return tone === "auto" || skip ? undefined : tone;
}

/** The page, card, muted, text and edge colours for a custom background and/or text colour. */
export function customSurfaces(cfg: PresetConfig, mode: Mode, text: number): Record<string, Oklch> {
  const light = LIGHTNESS[mode];
  const bgL = setTone(cfg, mode, cfg.bgTone) ?? light.background;
  const bgC = cfg.bgChroma === "auto" ? cfg.neutralChroma : cfg.bgChroma;
  const background = oklch(bgL, bgC, cfg.neutralHue);
  const card = oklch(bgL + (bgL > 0.5 ? 0.035 : 0.05), bgC, cfg.neutralHue);
  const muted = oklch(bgL + (bgL > 0.5 ? -0.035 : 0.07), bgC, cfg.neutralHue);
  const inkL = setTone(cfg, mode, cfg.inkTone) ?? light.foreground;
  const inkC = cfg.inkChroma === "auto" ? cfg.neutralChroma : cfg.inkChroma;
  const inkH = cfg.inkHue === "auto" ? cfg.neutralHue : cfg.inkHue;
  const refs = [background, card, muted];
  const foreground = fitAway(oklch(inkL, inkC, inkH), refs, text);
  const quiet = oklch(bgL + (foreground.l - bgL) * 0.6, inkC * 0.8, inkH);
  const high = cfg.contrast === "high";
  return {
    background,
    card,
    muted,
    foreground,
    mutedForeground: fitAway(quiet, refs, text),
    sidebar: card,
    border: withAlpha(foreground, high ? 0.3 : 0.15),
    input: withAlpha(foreground, high ? 0.4 : 0.22),
  };
}

/** Starting lightness of the brand colour, before contrast fitting. */
export const primaryTone = (cfg: PresetConfig, mode: Mode): number =>
  cfg.primaryTone === "auto" ? LIGHTNESS[mode].primaryBrand : cfg.primaryTone;

type BandInput = {
  readonly cfg: PresetConfig;
  readonly mode: Mode;
  readonly text: number;
  readonly background: Oklch;
  readonly foreground: Oklch;
  readonly onBrand: Oklch;
  readonly destructive: Oklch;
};

/** An interpolation from `from` toward `to` that keeps the hue of `from`. */
const toward = (from: Oklch, to: Oklch, amount: number): Oklch =>
  oklch(from.l + (to.l - from.l) * amount, from.c + (to.c - from.c) * amount, from.h);

/** `--band*`: the inverted section. `ink` swaps text and page; `accent` is the bright brand colour. */
export function bandColors({ cfg, mode, text, background, foreground }: BandInput): Record<string, Oklch> {
  const raw = oklch(primaryTone(cfg, mode), cfg.brandChroma, cfg.brandHue);
  const band = cfg.band === "accent" ? raw : foreground;
  const lighter = background.l > foreground.l ? background : foreground;
  const darker = background.l > foreground.l ? foreground : background;
  const onBand = cfg.band === "accent" ? fitAway(pickFg(band, lighter, darker), [band], text) : background;
  return {
    band,
    "band-foreground": onBand,
    "band-muted-foreground": fitAway(toward(onBand, band, 0.32), [band], text),
  };
}

/**
 * `--brand*`: the bright brand colour as a fill (buttons, tiles, bands). `primary` is fitted to the page for text
 * and may be darker; this one keeps the chosen lightness and fits only its own foreground.
 */
export function brandFillColors({ cfg, mode, text, background, foreground }: BandInput): Record<string, Oklch> {
  const raw = oklch(primaryTone(cfg, mode), cfg.brandChroma, cfg.brandHue);
  const lighter = background.l > foreground.l ? background : foreground;
  const darker = background.l > foreground.l ? foreground : background;
  // Fit both candidates and keep the one with more contrast. A mid-tone brand can still fall short of a high
  // contrast target with either, so the brand then moves (the foreground stays) until the pair meets it.
  const onBrand = [lighter, darker].map((color) => fitAway(color, [raw], text));
  const [first, second] = onBrand;
  const best =
    first !== undefined && second !== undefined && contrast(second, raw) > contrast(first, raw)
      ? second
      : (first ?? raw);
  return { brand: fitAway(raw, [best], text), "brand-foreground": best };
}

/** `--signal*`: the attention colour. Without a hue it is the destructive colour. */
export function signalColors({ cfg, mode, text, background, onBrand, destructive }: BandInput): Record<string, Oklch> {
  if (cfg.signalHue === "auto") {
    return { signal: destructive, "signal-foreground": onBrand };
  }
  const [start] = DESTRUCTIVE[mode];
  return {
    signal: fitAway(oklch(start, 0.2, cfg.signalHue), [onBrand, background], text),
    "signal-foreground": onBrand,
  };
}
