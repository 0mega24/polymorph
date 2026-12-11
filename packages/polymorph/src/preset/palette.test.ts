import { expect, test } from "vitest";

import { contrast, format, parse } from "./color.ts";
import type { Oklch } from "./color.ts";
import { ACCENTS, CHARTS, CONTRASTS, DEFAULT_CONFIG, SURFACES } from "./fields.ts";
import type { PresetConfig } from "./fields.ts";
import { LOOK_PALETTES } from "./look-palettes.ts";
import { contrastTargets, palette, TEXT_PAIRS, UI_PAIRS } from "./palette.ts";
import type { Mode } from "./palette.ts";

// Every hue at 30° steps, across brand/neutral chroma, contrast levels, surfaces, accents and charts.
const HUES = Array.from({ length: 12 }, (_, i) => i * 30);
const chromas = [0, 0.1, 0.2, 0.3].flatMap((brandChroma) =>
  [0, 0.045].map((neutralChroma) => ({ brandChroma, neutralChroma })),
);
const tones = CONTRASTS.flatMap((contrastLevel) =>
  SURFACES.map((surface, i) => ({
    contrast: contrastLevel,
    surface,
    accent: ACCENTS[i % ACCENTS.length] ?? "mono",
  })),
);
const cases: PresetConfig[] = HUES.flatMap((hue, hueIndex) => {
  const hues = {
    brandHue: hue,
    neutralHue: (hue + 90) % 360,
    chart: CHARTS[hueIndex % CHARTS.length] ?? "spectrum",
  };
  return chromas.flatMap((chroma) => tones.map((tone) => ({ ...DEFAULT_CONFIG, ...hues, ...chroma, ...tone })));
});

/** Contrast failures for one palette, measured on the values actually written to CSS. */
function contrastFailures(cfg: PresetConfig, mode: Mode): string[] {
  const written = new Map(Object.entries(palette(cfg, mode)).map(([name, color]) => [name, parse(format(color))]));
  const color = (name: string): Oklch => {
    const found = written.get(name);
    if (!found) {
      throw new Error(`palette has no ${name}`);
    }
    return found;
  };
  const { text, ui } = contrastTargets(cfg);
  const checks = [...TEXT_PAIRS.map((pair) => [pair, text] as const), ...UI_PAIRS.map((pair) => [pair, ui] as const)];
  return checks.flatMap(([[fg, bg], min]) => {
    const ratio = contrast(color(fg), color(bg));
    return ratio < min ? [`${mode} ${JSON.stringify(cfg)} ${fg}/${bg}=${ratio.toFixed(2)}`] : [];
  });
}

test(`colour pairs meet WCAG contrast in all ${cases.length * 2} palettes`, () => {
  const failures = cases.flatMap((cfg) => [...contrastFailures(cfg, "light"), ...contrastFailures(cfg, "dark")]);

  expect(failures).toStrictEqual([]);
});

test.each(Object.entries(LOOK_PALETTES))(
  "look palette %s meets the contrast targets in light and dark mode",
  (_, look) => {
    const failures = CONTRASTS.flatMap((level) => {
      const cfg = { ...DEFAULT_CONFIG, ...look, contrast: level };
      return [...contrastFailures(cfg, "light"), ...contrastFailures(cfg, "dark")];
    });

    expect(failures).toStrictEqual([]);
  },
);

test("a locked scheme gives the same palette in both modes", () => {
  const cfg = { ...DEFAULT_CONFIG, ...LOOK_PALETTES.acid };

  expect(palette(cfg, "light")).toStrictEqual(palette(cfg, "dark"));
  expect(palette({ ...cfg, scheme: "both" }, "light")).not.toStrictEqual(palette({ ...cfg, scheme: "both" }, "dark"));
});

test("a light-drawn background and text colour only apply in light mode unless the scheme is locked", () => {
  const cfg = { ...DEFAULT_CONFIG, ...LOOK_PALETTES.mustard };
  const dark = palette(cfg, "dark");

  expect(dark["background"]?.l).toBeLessThan(0.3);
  expect(palette(cfg, "light")["background"]?.l).toBeCloseTo(0.8, 1);
});
