import fs from "node:fs";

import { describe, expect, test } from "vitest";

import { decode, encode, randomConfig } from "./codec.ts";
import { toCss } from "./css.ts";
import { DEFAULT_CONFIG, FONTS_HEADING, FONTS_MONO, FONTS_SANS, SHAPES, TYPES } from "./fields.ts";
import type { PresetConfig } from "./fields.ts";
import { fontPackages, fontStack, LOOK_TYPE_FONTS } from "./fonts.ts";
import { LOOK_PALETTES } from "./look-palettes.ts";

// Park–Miller generator (as in codec.test.ts): seeded, so the random configs and the coverage are the same on
// every run.
function seededRandom(seed: number): () => number {
  const modulus = 2_147_483_647;
  let state = seed;
  return () => {
    state = (state * 48_271) % modulus;
    return state / modulus;
  };
}

function mustDecode(code: string): PresetConfig {
  const cfg = decode(code);
  if (!cfg) {
    throw new Error(`Test code ${code} does not decode`);
  }
  return cfg;
}

// Fixed codes pin the generated CSS; a diff here means existing presets would change for users.
const PINNED_CODES = [encode(DEFAULT_CONFIG), "a1b2C3d4E5f6", "aZZZZZZZZZZ", "a7x9Kq2Lm4Pz"];

describe("toCss", () => {
  test("same config gives byte-identical CSS", () => {
    const random = seededRandom(42);
    for (let i = 0; i < 50; i++) {
      const cfg = randomConfig(random);

      expect(toCss(cfg)).toBe(toCss(structuredClone(cfg)));
    }
  });

  test.each(PINNED_CODES)("snapshot for %s", async (code) => {
    await expect(toCss(mustDecode(code))).toMatchFileSnapshot(`__snapshots__/${code}.css`);
  });

  // One file per axis: every type, every shape and every palette, each next to the default config.
  test("snapshot of every type", async () => {
    const css = TYPES.map((type) => toCss({ ...DEFAULT_CONFIG, type })).join("\n");

    await expect(css).toMatchFileSnapshot("__snapshots__/types.css");
  });

  test("snapshot of every shape", async () => {
    const css = SHAPES.map((shape) => toCss({ ...DEFAULT_CONFIG, shape })).join("\n");

    await expect(css).toMatchFileSnapshot("__snapshots__/shapes.css");
  });

  test("snapshot of every palette", async () => {
    const css = Object.values(LOOK_PALETTES)
      .map((look) => toCss({ ...DEFAULT_CONFIG, ...look }))
      .join("\n");

    await expect(css).toMatchFileSnapshot("__snapshots__/palettes.css");
  });

  test("default type, shape and colours write no look variables", () => {
    expect(toCss(DEFAULT_CONFIG)).not.toMatch(/--(?:band|signal|pm-eyebrow|pm-gutter|pm-card)|data-slot/u);
  });

  test("a shape writes its structural rules under the preset selector, wide ones inside a container query", () => {
    const css = toCss({ ...DEFAULT_CONFIG, shape: "tufte" }, '[data-pm-preset="x"]');

    expect(css).toContain('[data-pm-preset="x"] [data-slot="sidenote"] {');
    expect(css).toContain("@container (min-width: 56.25rem) {");
  });

  test("type overrides style and shape overrides radius, once each", () => {
    const css = toCss({ ...DEFAULT_CONFIG, style: "bold", type: "metro", shape: "rams" });

    expect(css.match(/--pm-heading-weight:/gu)).toHaveLength(1);
    expect(css).toContain("--pm-heading-weight: 300;");
    expect(css.match(/--radius:/gu)).toHaveLength(1);
    expect(css).toContain("--radius: 0.875rem;");
  });

  test("a look colour writes the unfitted brand fill; a plain preset does not", () => {
    expect(toCss(DEFAULT_CONFIG)).not.toContain("--brand");

    const css = toCss({ ...DEFAULT_CONFIG, ...LOOK_PALETTES.riso });

    expect(css).toContain("--brand: oklch(0.7 ");
    expect(css).toContain("--brand-foreground:");
  });

  test("shapes write the new look variables: wrap width, chip radius, no card shadow, outline buttons", () => {
    const swiss = toCss({ ...DEFAULT_CONFIG, shape: "swiss" });

    expect(swiss).toContain("--pm-wrap-width: 80rem;");
    expect(swiss).toContain("--pm-card-shadow: 0 0 #0000;");
    expect(swiss).toContain("--pm-card-rule-color: currentColor;");
    expect(swiss).toContain("--pm-outline-border: currentColor;");
    expect(swiss).toContain("--pm-alt-button: var(--band-foreground, var(--background));");
    expect(toCss({ ...DEFAULT_CONFIG, shape: "calm" })).toContain("--pm-chip-radius: 9999px;");
    expect(toCss({ ...DEFAULT_CONFIG, shape: "calm" })).toContain("--pm-h2-scale: 0.78;");
    expect(toCss({ ...DEFAULT_CONFIG, shape: "tufte" })).toContain("--pm-wrap-width: 73.75rem;");
    expect(toCss({ ...DEFAULT_CONFIG, shape: "wabi" })).toContain("--pm-wrap-width: 70rem;");
  });

  test("swiss draws its rule above section headings, not across every rail", () => {
    const css = toCss({ ...DEFAULT_CONFIG, shape: "swiss" }, '[data-pm-preset="x"]');

    expect(css).toContain('[data-pm-preset="x"] [data-slot="heading"][data-size="section"] {');
    expect(css).not.toContain('[data-slot="section-rail"] {');
  });

  test("the metro first tile re-points text colours and buttons; wabi has an off-grid rule", () => {
    const metro = toCss({ ...DEFAULT_CONFIG, shape: "metro" });

    expect(metro).toContain("--foreground: var(--brand-foreground, var(--primary-foreground));");
    expect(metro).toContain("--pm-button: var(--brand-foreground, var(--primary-foreground));");
    expect(toCss({ ...DEFAULT_CONFIG, shape: "wabi" })).toContain("[data-offgrid] {");
  });

  test("tufte sets the body size and the others leave it alone", () => {
    expect(toCss({ ...DEFAULT_CONFIG, type: "tufte" })).toContain("--pm-body-size: 1.1875rem;");
    expect(toCss({ ...DEFAULT_CONFIG, type: "swiss" })).not.toContain("--pm-body-size");
  });

  test("mono sets the page font family and the others leave it alone", () => {
    expect(toCss({ ...DEFAULT_CONFIG, type: "mono" })).toContain("--pm-type-family: var(--pm-font-mono);");
    expect(toCss({ ...DEFAULT_CONFIG, type: "swiss" })).not.toContain("--pm-type-family");
  });

  test("theme.css reads the type family at the element, for the body and the headings", () => {
    const css = fs.readFileSync(new URL("../../styles/theme-core.css", import.meta.url), "utf8");

    expect(css).toContain("font-family: var(--pm-type-family, inherit);");
    expect(css).toContain("font-family: var(--pm-type-family, var(--pm-font-heading, var(--font-heading)));");
  });

  test("styles/default-preset.css is up to date (run `pnpm gen:css`)", () => {
    const file = fs.readFileSync(new URL("../../styles/default-preset.css", import.meta.url), "utf8");

    expect(file).toBe(toCss(DEFAULT_CONFIG));
  });

  test("scoped output covers forced dark, system dark and the element itself", () => {
    const css = toCss(DEFAULT_CONFIG, '[data-pm-preset="x"]');

    expect(css).toContain('[data-pm-preset="x"].dark, .dark [data-pm-preset="x"]');
    expect(css).toContain(':root:not(.light) [data-pm-preset="x"]:not(.light), [data-pm-preset="x"]:root:not(.light)');
  });
});

const NAMED_FONTS = [
  ...FONTS_SANS.filter((key) => key !== "system").map((key) => [key, "sans"] as const),
  ...FONTS_HEADING.filter((key) => key !== "inherit").map((key) => [key, "sans"] as const),
  ...FONTS_MONO.filter((key) => key !== "system-mono").map((key) => [key, "mono"] as const),
];

test.each(NAMED_FONTS)("font %s has a family name (no silent fallback)", (key, kind) => {
  expect(fontStack(key, kind)).toMatch(/^"/u);
});

test("fontPackages lists each needed package once", () => {
  expect(fontPackages(DEFAULT_CONFIG)).toStrictEqual([]);
  expect(
    fontPackages({ ...DEFAULT_CONFIG, fontSans: "inter", fontHeading: "inter", fontMono: "ibm-plex-mono" }),
  ).toStrictEqual(["@fontsource-variable/inter", "@fontsource/ibm-plex-mono"]);
});

test.each(Object.entries(LOOK_TYPE_FONTS))("type %s has fonts that exist", (_, fonts) => {
  expect(FONTS_SANS).toContain(fonts.fontSans);
  expect(FONTS_HEADING).toContain(fonts.fontHeading);
  expect(FONTS_MONO).toContain(fonts.fontMono);
  expect(fontPackages({ ...DEFAULT_CONFIG, ...fonts }).length).toBeGreaterThan(0);
});
