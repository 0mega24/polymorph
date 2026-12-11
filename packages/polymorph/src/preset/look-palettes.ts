import type { PresetConfig } from "./fields.ts";

// The 14 palettes of the look lab as colour-only partial configs: `{ ...DEFAULT_CONFIG, ...LOOK_PALETTES.riso }`.
// Hex values are in the lab's COLOUR section. Background, text and primary are within ΔE_OK 0.03 of the lab
// (checked in look-palettes.test.ts); where contrast fitting must move the primary, a comment says why.
// Dark palettes lock the scheme to dark. Signal colours keep the lab hue; their lightness and chroma are fitted.
export type LookPaletteName =
  | "paper"
  | "klein"
  | "acid"
  | "riso"
  | "amber"
  | "plum"
  | "safety"
  | "pistachio"
  | "blueprint"
  | "lilac"
  | "mustard"
  | "oxblood"
  | "coral"
  | "clay";
export type LookPalette = Pick<
  PresetConfig,
  | "brandHue"
  | "brandChroma"
  | "neutralHue"
  | "neutralChroma"
  | "scheme"
  | "bgTone"
  | "bgChroma"
  | "inkHue"
  | "inkChroma"
  | "inkTone"
  | "primaryTone"
  | "band"
  | "signalHue"
>;

export const LOOK_PALETTES: Record<LookPaletteName, LookPalette> = {
  paper: {
    brandHue: 30,
    brandChroma: 0.2,
    neutralHue: 90,
    neutralChroma: 0.009,
    scheme: "both",
    bgTone: 0.96,
    bgChroma: 0.01,
    inkHue: 85,
    inkChroma: 0,
    inkTone: 0.22,
    primaryTone: 0.54,
    band: "ink",
    signalHue: 30,
  },
  klein: {
    brandHue: 265,
    brandChroma: 0.22,
    neutralHue: 90,
    neutralChroma: 0.012,
    scheme: "both",
    bgTone: 0.96,
    bgChroma: 0.01,
    inkHue: 265,
    inkChroma: 0.22,
    inkTone: 0.4,
    primaryTone: 0.4,
    band: "ink",
    signalHue: 40,
  },
  acid: {
    brandHue: 120,
    brandChroma: 0.22,
    neutralHue: 120,
    neutralChroma: 0.006,
    scheme: "dark",
    bgTone: 0.16,
    bgChroma: 0.01,
    inkHue: 115,
    inkChroma: 0.01,
    inkTone: 0.94,
    primaryTone: 0.94,
    band: "accent",
    signalHue: 35,
  },
  // primary: the lab pink (0.70 L) is 2.8:1 on the page; fitted to 4.5:1 (primary is also used as text). The bright pink stays in the accent band.
  riso: {
    brandHue: 355,
    brandChroma: 0.22,
    neutralHue: 85,
    neutralChroma: 0.021,
    scheme: "both",
    bgTone: 0.96,
    bgChroma: 0.02,
    inkHue: 270,
    inkChroma: 0.15,
    inkTone: 0.36,
    primaryTone: 0.7,
    band: "accent",
    signalHue: 355,
  },
  amber: {
    brandHue: 75,
    brandChroma: 0.14,
    neutralHue: 80,
    neutralChroma: 0.015,
    scheme: "dark",
    bgTone: 0.18,
    bgChroma: 0.02,
    inkHue: 75,
    inkChroma: 0.15,
    inkTone: 0.82,
    primaryTone: 0.82,
    band: "accent",
    signalHue: 35,
  },
  plum: {
    brandHue: 45,
    brandChroma: 0.14,
    neutralHue: 320,
    neutralChroma: 0.045,
    scheme: "dark",
    bgTone: 0.24,
    bgChroma: 0.06,
    inkHue: 345,
    inkChroma: 0.02,
    inkTone: 0.94,
    primaryTone: 0.8,
    band: "accent",
    signalHue: 90,
  },
  // primary: the lab orange (0.67 L) is 2.2:1 on the grey page; fitted to 4.5:1. Its bright form is not used.
  safety: {
    brandHue: 35,
    brandChroma: 0.22,
    neutralHue: 235,
    neutralChroma: 0.003,
    scheme: "both",
    bgTone: 0.88,
    bgChroma: 0,
    inkHue: 260,
    inkChroma: 0.01,
    inkTone: 0.2,
    primaryTone: 0.66,
    band: "ink",
    signalHue: 35,
  },
  pistachio: {
    brandHue: 45,
    brandChroma: 0.04,
    neutralHue: 130,
    neutralChroma: 0.045,
    scheme: "both",
    bgTone: 0.9,
    bgChroma: 0.05,
    inkHue: 45,
    inkChroma: 0.04,
    inkTone: 0.28,
    primaryTone: 0.28,
    band: "ink",
    signalHue: 40,
  },
  blueprint: {
    brandHue: 235,
    brandChroma: 0.1,
    neutralHue: 260,
    neutralChroma: 0.045,
    scheme: "dark",
    bgTone: 0.26,
    bgChroma: 0.07,
    inkHue: 260,
    inkChroma: 0.03,
    inkTone: 0.94,
    primaryTone: 0.82,
    band: "accent",
    signalHue: 90,
  },
  lilac: {
    brandHue: 155,
    brandChroma: 0.04,
    neutralHue: 300,
    neutralChroma: 0.042,
    scheme: "both",
    bgTone: 0.88,
    bgChroma: 0.04,
    inkHue: 155,
    inkChroma: 0.05,
    inkTone: 0.28,
    primaryTone: 0.28,
    band: "ink",
    signalHue: 40,
  },
  mustard: {
    brandHue: 65,
    brandChroma: 0.02,
    neutralHue: 85,
    neutralChroma: 0.045,
    scheme: "both",
    bgTone: 0.8,
    bgChroma: 0.15,
    inkHue: 65,
    inkChroma: 0.01,
    inkTone: 0.2,
    primaryTone: 0.2,
    band: "ink",
    signalHue: 30,
  },
  oxblood: {
    brandHue: 15,
    brandChroma: 0.12,
    neutralHue: 60,
    neutralChroma: 0.015,
    scheme: "both",
    bgTone: 0.94,
    bgChroma: 0.02,
    inkHue: 15,
    inkChroma: 0.08,
    inkTone: 0.24,
    primaryTone: 0.36,
    band: "ink",
    signalHue: 15,
  },
  // primary: the lab coral (0.71 L) is 2.6:1 on the cream page; fitted to 4.5:1.
  coral: {
    brandHue: 30,
    brandChroma: 0.18,
    neutralHue: 50,
    neutralChroma: 0.018,
    scheme: "both",
    bgTone: 0.96,
    bgChroma: 0.02,
    inkHue: 195,
    inkChroma: 0.05,
    inkTone: 0.34,
    primaryTone: 0.72,
    band: "ink",
    signalHue: 30,
  },
  clay: {
    brandHue: 40,
    brandChroma: 0.12,
    neutralHue: 70,
    neutralChroma: 0.021,
    scheme: "both",
    bgTone: 0.9,
    bgChroma: 0.02,
    inkHue: 55,
    inkChroma: 0.02,
    inkTone: 0.32,
    primaryTone: 0.5,
    band: "ink",
    signalHue: 40,
  },
};
