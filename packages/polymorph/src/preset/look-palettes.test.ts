import { expect, test } from "vitest";

import { format, parse } from "./color.ts";
import { DEFAULT_CONFIG } from "./fields.ts";
import { LOOK_PALETTES } from "./look-palettes.ts";
import type { LookPaletteName } from "./look-palettes.ts";
import { palette } from "./palette.ts";

// OKLCH [l, c, h] of the background, text and accent hex values in the look lab's COLOUR section (look-lab.html).
type Lch = readonly [number, number, number];
const LAB: readonly { name: LookPaletteName; bg: Lch; ink: Lch; accent: Lch }[] = [
  { name: "paper", bg: [0.967, 0.0082, 91.4829], ink: [0.2225, 0.0041, 84.5879], accent: [0.5392, 0.1934, 29.2414] },
  { name: "klein", bg: [0.952, 0.0124, 91.5197], ink: [0.4059, 0.2235, 267.4668], accent: [0.4059, 0.2235, 267.4668] },
  { name: "acid", bg: [0.166, 0.0063, 122.1117], ink: [0.9325, 0.0148, 115.048], accent: [0.9382, 0.2104, 121.5676] },
  { name: "riso", bg: [0.9508, 0.02, 84.5903], ink: [0.3644, 0.1473, 271.0767], accent: [0.695, 0.2229, 355.3109] },
  { name: "amber", bg: [0.1801, 0.015, 81.3705], ink: [0.8245, 0.1486, 73.3464], accent: [0.8245, 0.1486, 73.3464] },
  { name: "plum", bg: [0.2326, 0.0635, 319.3094], ink: [0.9449, 0.0186, 347.4326], accent: [0.7901, 0.1315, 47.2444] },
  { name: "safety", bg: [0.8805, 0.0043, 236.5046], ink: [0.2038, 0.0067, 258.3676], accent: [0.6696, 0.222, 37.4179] },
  {
    name: "pistachio",
    bg: [0.8951, 0.0473, 128.4828],
    ink: [0.2801, 0.0412, 43.2958],
    accent: [0.2801, 0.0412, 43.2958],
  },
  {
    name: "blueprint",
    bg: [0.2573, 0.0732, 259.785],
    ink: [0.931, 0.033, 261.0329],
    accent: [0.8297, 0.1025, 232.724],
  },
  {
    name: "lilac",
    bg: [0.8825, 0.0417, 297.7371],
    ink: [0.2801, 0.0493, 155.0912],
    accent: [0.2801, 0.0493, 155.0912],
  },
  { name: "mustard", bg: [0.7982, 0.1521, 86.3094], ink: [0.2044, 0.0125, 67.0277], accent: [0.2044, 0.0125, 67.0277] },
  { name: "oxblood", bg: [0.9336, 0.0153, 61.3373], ink: [0.2405, 0.0772, 13.8507], accent: [0.3558, 0.1227, 16.805] },
  { name: "coral", bg: [0.9672, 0.0178, 48.5313], ink: [0.3303, 0.0483, 197.1628], accent: [0.7138, 0.1801, 30.794] },
  { name: "clay", bg: [0.9028, 0.0213, 72.1352], ink: [0.312, 0.0224, 55.4243], accent: [0.5058, 0.1167, 40.3402] },
];
// Palettes whose bright accent cannot be the primary: it is also used as text on the page and needs 4.5:1.
const PRIMARY_FITTED: ReadonlySet<LookPaletteName> = new Set(["riso", "safety", "coral"]);
const MAX_DELTA = 0.03;

/** ΔE_OK: the distance in OKLab between a written colour and a lab colour. */
function deltaE(written: string, [l2, c2, h2]: Lch): number {
  const { l, c, h } = parse(written);
  const rad = Math.PI / 180;
  return Math.hypot(
    l - l2,
    c * Math.cos(h * rad) - c2 * Math.cos(h2 * rad),
    c * Math.sin(h * rad) - c2 * Math.sin(h2 * rad),
  );
}

const lightColor = (name: LookPaletteName, color: string): string =>
  format(palette({ ...DEFAULT_CONFIG, ...LOOK_PALETTES[name] }, "light")[color] ?? { l: 0, c: 0, h: 0, alpha: 1 });

test.each(LAB)("look palette $name background and text are close to the lab", (lab) => {
  expect(deltaE(lightColor(lab.name, "background"), lab.bg)).toBeLessThan(MAX_DELTA);
  expect(deltaE(lightColor(lab.name, "foreground"), lab.ink)).toBeLessThan(MAX_DELTA);
});

test.each(LAB.filter((lab) => !PRIMARY_FITTED.has(lab.name)))(
  "look palette $name primary is close to the lab accent",
  (lab) => {
    expect(deltaE(lightColor(lab.name, "primary"), lab.accent)).toBeLessThan(MAX_DELTA);
  },
);
