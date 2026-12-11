// OKLCH helpers: sRGB gamut mapping and WCAG contrast. Every colour is rounded to what gets
// written to CSS, so contrast is measured on the exact values users receive.

export type Oklch = { readonly l: number; readonly c: number; readonly h: number; readonly alpha: number };
type Rgb = readonly [number, number, number];

function toLinearSrgb({ l, c, h }: Oklch): Rgb {
  const rad = (h * Math.PI) / 180;
  const a = c * Math.cos(rad);
  const b = c * Math.sin(rad);
  const long = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const medium = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const short = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ];
}

const inGamut = (color: Oklch): boolean =>
  toLinearSrgb(color).every((channel) => channel >= -1e-4 && channel <= 1 + 1e-4);

/** Highest chroma (≤ `chroma`) that keeps this lightness and hue inside sRGB, by bisection. */
function maxInGamutChroma(l: number, chroma: number, h: number): number {
  if (inGamut({ l, c: chroma, h, alpha: 1 })) {
    return chroma;
  }
  let low = 0;
  let high = chroma;
  for (let step = 0; step < 24; step++) {
    const mid = (low + high) / 2;
    if (inGamut({ l, c: mid, h, alpha: 1 })) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return low;
}

/** Builds an opaque colour inside sRGB: keeps lightness and hue, lowers chroma until it fits. Rounded for CSS output. */
export function oklch(l: number, c: number, h: number): Oklch {
  const lightness = Math.round(Math.min(1, Math.max(0, l)) * 1e4) / 1e4;
  const hue = Math.round((((h % 360) + 360) % 360) * 100) / 100;
  // Round chroma down so rounding never leaves the gamut.
  const chroma = Math.floor(maxInGamutChroma(lightness, Math.max(0, c), hue) * 1e4) / 1e4;
  return { l: lightness, c: chroma, h: chroma === 0 ? 0 : hue, alpha: 1 };
}

export const withAlpha = (color: Oklch, alpha: number): Oklch => ({ ...color, alpha });

function luminance(color: Oklch): number {
  const [red = 0, green = 0, blue = 0] = toLinearSrgb(color).map((channel) => Math.min(1, Math.max(0, channel)));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrast(a: Oklch, b: Oklch): number {
  const first = luminance(a);
  const second = luminance(b);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/** Keeps ratios safely above the threshold after rounding. */
const MARGIN = 0.05;

/** Moves `color`'s lightness away from `refs` until it reaches `min` contrast against all of them (or hits black/white). */
export function fitAway(color: Oklch, refs: readonly Oklch[], min: number): Oklch {
  const refLuminance = refs.reduce((sum, ref) => sum + luminance(ref), 0) / refs.length;
  const direction = luminance(color) <= refLuminance ? -1 : 1;
  let out = color;
  for (let step = 0; step < 200 && refs.some((ref) => contrast(out, ref) < min + MARGIN); step++) {
    const l = out.l + direction * 0.005;
    if (l < 0 || l > 1) {
      break;
    }
    out = withAlpha(oklch(l, color.c, color.h), color.alpha);
  }
  return out;
}

/** Picks the lighter or darker of two candidates, whichever contrasts more with `background`. */
export function pickFg(background: Oklch, light: Oklch, dark: Oklch): Oklch {
  return contrast(light, background) >= contrast(dark, background) ? light : dark;
}

export function format({ l, c, h, alpha }: Oklch): string {
  return alpha < 1 ? `oklch(${l} ${c} ${h} / ${Math.round(alpha * 100)}%)` : `oklch(${l} ${c} ${h})`;
}

const PATTERN = /^oklch\((?<l>[\d.]+) (?<c>[\d.]+) (?<h>[\d.]+)(?: \/ (?<alpha>[\d.]+)%)?\)$/u;

export function parse(css: string): Oklch {
  const groups = PATTERN.exec(css)?.groups;
  if (groups === undefined) {
    throw new Error(`Not an oklch() colour: ${css}`);
  }
  const { l, c, h, alpha } = groups;
  return { l: Number(l), c: Number(c), h: Number(h), alpha: alpha === undefined ? 1 : Number(alpha) / 100 };
}
