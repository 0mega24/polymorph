import { BANDS, BG_CHROMAS, HUES_AUTO, INK_CHROMAS, SCHEMES, SHAPES, TONES, TYPES } from "./look-fields.ts";

// The preset code layout. APPEND-ONLY: never reorder, remove or re-step anything here.
// Codes in the wild decode through this table forever. Adding a field needs a new version letter.

export const STYLES = ["studio", "soft", "crisp", "editorial", "bold"] as const;
export const ACCENTS = ["mono", "analogous", "complementary", "triadic"] as const;
export const CHARTS = ["spectrum", "brand", "analogous", "warm", "cool"] as const;
export const RADII = [0, 0.25, 0.375, 0.5, 0.625, 0.75, 1, 1.25, 1.5] as const;
export const DENSITIES = ["auto", "compact", "default", "comfortable"] as const;
// Version "a" font lists are frozen: an `a` code with an index past the end still means the default font.
const FONTS_SANS_A = [
  "system",
  "inter",
  "geist",
  "figtree",
  "dm-sans",
  "manrope",
  "ibm-plex-sans",
  "public-sans",
  "nunito-sans",
  "outfit",
  "space-grotesk",
  "instrument-sans",
  "noto-sans",
  "roboto",
  "montserrat",
  "raleway",
  "source-sans-3",
  "onest",
] as const;
const FONTS_HEADING_A = [
  "inherit",
  "inter",
  "geist",
  "figtree",
  "dm-sans",
  "manrope",
  "ibm-plex-sans",
  "outfit",
  "space-grotesk",
  "instrument-sans",
  "montserrat",
  "raleway",
  "onest",
  "lora",
  "merriweather",
  "playfair-display",
  "eb-garamond",
  "fraunces",
  "noto-serif",
  "roboto-slab",
  "instrument-serif",
] as const;
/** Current lists: the `a` lists plus the fonts the type paradigms need (version `b` and later). */
export const FONTS_SANS = [...FONTS_SANS_A, "inter-tight", "lato", "ubuntu-sans", "crimson-pro"] as const;
export const FONTS_HEADING = [
  ...FONTS_HEADING_A,
  "inter-tight",
  "lato",
  "ubuntu-sans",
  "crimson-pro",
  "noto-serif-display",
] as const;
export const FONTS_MONO = [
  "system-mono",
  "geist-mono",
  "jetbrains-mono",
  "ibm-plex-mono",
  "fira-code",
  "source-code-pro",
] as const;
export const FONT_SCALES = [0.875, 0.9375, 1, 1.0625, 1.125, 1.1875, 1.25] as const;
export const BORDERS = [1, 1.5, 2] as const;
export const SHADOWS = ["none", "subtle", "default", "strong"] as const;
export const MOTIONS = ["none", "reduced", "default", "expressive"] as const;
export const SURFACES = ["default", "inverted", "translucent", "inverted-translucent"] as const;
export const ICON_LIBRARIES = [
  "none",
  "lucide",
  "tabler",
  "phosphor",
  "heroicons",
  "radix",
  "hugeicons",
  "remix",
] as const;
export const CONTRASTS = ["standard", "high"] as const;

export { BANDS, BG_CHROMAS, HUES_AUTO, INK_CHROMAS, SCHEMES, SHAPES, TONES, TYPES } from "./look-fields.ts";

export type PresetConfig = {
  style: (typeof STYLES)[number];
  /** OKLCH hue, 0–355 in steps of 5. */
  brandHue: number;
  /** OKLCH chroma, 0–0.30 in steps of 0.02. 0 gives a neutral (grey) brand. */
  brandChroma: number;
  neutralHue: number;
  /** How tinted the greys are: 0–0.045 in steps of 0.003. */
  neutralChroma: number;
  accent: (typeof ACCENTS)[number];
  chart: (typeof CHARTS)[number];
  /** rem */
  radius: (typeof RADII)[number];
  density: (typeof DENSITIES)[number];
  fontSans: (typeof FONTS_SANS)[number];
  fontHeading: (typeof FONTS_HEADING)[number];
  fontMono: (typeof FONTS_MONO)[number];
  fontScale: (typeof FONT_SCALES)[number];
  /** px */
  border: (typeof BORDERS)[number];
  shadow: (typeof SHADOWS)[number];
  motion: (typeof MOTIONS)[number];
  surface: (typeof SURFACES)[number];
  iconLibrary: (typeof ICON_LIBRARIES)[number];
  contrast: (typeof CONTRASTS)[number];
  /** Version b: type paradigm (headings, eyebrows, numerals). */
  type: (typeof TYPES)[number];
  /** Version b: shape paradigm (radii, cards, gutters, structure). */
  shape: (typeof SHAPES)[number];
  /** Version b: `light` or `dark` locks the palette; `both` follows the system. */
  scheme: (typeof SCHEMES)[number];
  /** Version b: background lightness; `auto` = white (light) or near-black (dark). */
  bgTone: (typeof TONES)[number];
  /** Version b: background chroma; `auto` = `neutralChroma`. Tint uses `neutralHue`. */
  bgChroma: (typeof BG_CHROMAS)[number];
  /** Version b: text hue; `auto` = `neutralHue`. */
  inkHue: (typeof HUES_AUTO)[number];
  /** Version b: text chroma; `auto` = `neutralChroma`. */
  inkChroma: (typeof INK_CHROMAS)[number];
  /** Version b: text lightness; `auto` = near-black (light) or near-white (dark). */
  inkTone: (typeof TONES)[number];
  /** Version b: primary lightness before contrast fitting; `auto` = built-in. */
  primaryTone: (typeof TONES)[number];
  /** Version b: inverted section is the text colour (`ink`) or the bright brand colour (`accent`). */
  band: (typeof BANDS)[number];
  /** Version b: attention colour hue; `auto` = destructive. */
  signalHue: (typeof HUES_AUTO)[number];
};

export const DEFAULT_CONFIG: PresetConfig = {
  style: "studio",
  brandHue: 255,
  brandChroma: 0.16,
  neutralHue: 255,
  neutralChroma: 0.006,
  accent: "mono",
  chart: "spectrum",
  radius: 0.625,
  density: "auto",
  fontSans: "system",
  fontHeading: "inherit",
  fontMono: "system-mono",
  fontScale: 1,
  border: 1,
  shadow: "subtle",
  motion: "default",
  surface: "default",
  iconLibrary: "none",
  contrast: "standard",
  type: "default",
  shape: "default",
  scheme: "both",
  bgTone: "auto",
  bgChroma: "auto",
  inkHue: "auto",
  inkChroma: "auto",
  inkTone: "auto",
  primaryTone: "auto",
  band: "ink",
  signalHue: "auto",
};

export type Range = { readonly min: number; readonly step: number; readonly count: number };
export const HUE_RANGE: Range = { min: 0, step: 5, count: 72 };
export const BRAND_CHROMA_RANGE: Range = { min: 0, step: 0.02, count: 16 };
export const NEUTRAL_CHROMA_RANGE: Range = { min: 0, step: 0.003, count: 16 };

type ListField = {
  readonly key: keyof PresetConfig;
  readonly bits: number;
  readonly values: readonly (string | number)[];
};
type RangeField = Range & { readonly key: keyof PresetConfig; readonly bits: number };
export type Field = ListField | RangeField;

/** Bit widths leave headroom so lists can grow without a new version. */
export const FIELDS_A: readonly Field[] = [
  { key: "style", bits: 4, values: STYLES },
  { key: "brandHue", bits: 7, ...HUE_RANGE },
  { key: "brandChroma", bits: 4, ...BRAND_CHROMA_RANGE },
  { key: "neutralHue", bits: 7, ...HUE_RANGE },
  { key: "neutralChroma", bits: 4, ...NEUTRAL_CHROMA_RANGE },
  { key: "accent", bits: 3, values: ACCENTS },
  { key: "chart", bits: 4, values: CHARTS },
  { key: "radius", bits: 4, values: RADII },
  { key: "density", bits: 3, values: DENSITIES },
  { key: "fontSans", bits: 6, values: FONTS_SANS_A },
  { key: "fontHeading", bits: 6, values: FONTS_HEADING_A },
  { key: "fontMono", bits: 4, values: FONTS_MONO },
  { key: "fontScale", bits: 3, values: FONT_SCALES },
  { key: "border", bits: 2, values: BORDERS },
  { key: "shadow", bits: 2, values: SHADOWS },
  { key: "motion", bits: 2, values: MOTIONS },
  { key: "surface", bits: 3, values: SURFACES },
  { key: "iconLibrary", bits: 4, values: ICON_LIBRARIES },
  { key: "contrast", bits: 2, values: CONTRASTS },
];

/** Version b = every `a` field (same order and bits; the two font lists are longer), then the look fields. Index 0 of each new field is its default, so an `a` code is a `b` code. */
const LONGER_LISTS = new Map<keyof PresetConfig, Field>([
  ["fontSans", { key: "fontSans", bits: 6, values: FONTS_SANS }],
  ["fontHeading", { key: "fontHeading", bits: 6, values: FONTS_HEADING }],
]);
export const FIELDS_B: readonly Field[] = [
  ...FIELDS_A.map((field) => LONGER_LISTS.get(field.key) ?? field),
  { key: "type", bits: 3, values: TYPES },
  { key: "shape", bits: 3, values: SHAPES },
  { key: "scheme", bits: 2, values: SCHEMES },
  { key: "bgTone", bits: 6, values: TONES },
  { key: "bgChroma", bits: 5, values: BG_CHROMAS },
  { key: "inkHue", bits: 7, values: HUES_AUTO },
  { key: "inkChroma", bits: 5, values: INK_CHROMAS },
  { key: "inkTone", bits: 6, values: TONES },
  { key: "primaryTone", bits: 6, values: TONES },
  { key: "band", bits: 1, values: BANDS },
  { key: "signalHue", bits: 7, values: HUES_AUTO },
];
