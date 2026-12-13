import { decode, encode, LOOK_PALETTES, LOOK_TYPE_FONTS, SHAPES, TYPES } from "@omega24/polymorph/preset";

import { presets } from "../../../e2e/presets.ts";

export const DEFAULT_PRESET = presets["Default"] ?? "";

/** Storybook globals are untyped; read one as a string with a fallback. */
export const globalString = (value: unknown, fallback: string): string =>
  typeof value === "string" && value !== "" ? value : fallback;

/** The toolbar's preset code, with the chosen type, shape and palette over it ("default" keeps the preset's own). */
export const presetCode = (globals: Record<string, unknown>): string => {
  const code = globalString(globals["preset"], DEFAULT_PRESET);
  const cfg = decode(code);
  if (!cfg) {
    return code;
  }
  const type = TYPES.find((name) => name === globals["type"]) ?? "default";
  const shape = SHAPES.find((name) => name === globals["shape"]) ?? "default";
  const palette = Object.entries(LOOK_PALETTES).find(([name]) => name === globals["palette"])?.[1];
  return encode({
    ...cfg,
    ...(type === "default" ? {} : { type, ...LOOK_TYPE_FONTS[type] }),
    ...(shape === "default" ? {} : { shape }),
    ...palette,
  });
};
