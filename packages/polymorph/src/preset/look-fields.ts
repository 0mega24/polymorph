// Version "b" additions (re-exported by fields.ts). The first value of every list is the default and emits no CSS.
export const TYPES = ["default", "swiss", "metro", "tufte", "rams", "wabi", "calm", "mono"] as const;
export const SHAPES = ["default", "swiss", "metro", "tufte", "rams", "wabi", "calm"] as const;
export const SCHEMES = ["both", "light", "dark"] as const;
export const BANDS = ["ink", "accent"] as const;

/** "auto" first, then `count` values from `min` in steps of `step`. */
const withAuto = (min: number, step: number, count: number): readonly ("auto" | number)[] => [
  "auto",
  ...Array.from({ length: count }, (_, i) => Number((min + i * step).toFixed(6))),
];
/** OKLCH lightness 0.10–1.00 in steps of 0.02. */
export const TONES = withAuto(0.1, 0.02, 46);
/** OKLCH chroma 0–0.16 in steps of 0.01 (backgrounds). */
export const BG_CHROMAS = withAuto(0, 0.01, 17);
/** OKLCH chroma 0–0.30 in steps of 0.01 (text). */
export const INK_CHROMAS = withAuto(0, 0.01, 31);
/** OKLCH hue 0–355 in steps of 5. */
export const HUES_AUTO = withAuto(0, 5, 72);
