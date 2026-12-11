import { describe, expect, test } from "vitest";

import { decode, encode, isPresetCode, randomConfig } from "./codec.ts";
import { DEFAULT_CONFIG, FIELDS_B } from "./fields.ts";
import type { Field, PresetConfig } from "./fields.ts";
import { LOOK_PALETTES } from "./look-palettes.ts";

// Park–Miller generator: seeded, so the random cases are the same on every run.
function seededRandom(seed: number): () => number {
  const modulus = 2_147_483_647;
  let state = seed;
  return () => {
    state = (state * 48_271) % modulus;
    return state / modulus;
  };
}

const allValues = (field: Field): readonly (string | number)[] =>
  "step" in field
    ? Array.from({ length: field.count }, (_, i) => Number((field.min + i * field.step).toFixed(6)))
    : field.values;

/** A config with one field replaced, possibly by an invalid value (encode validates at runtime). */
const withValue = (key: string, value: unknown): PresetConfig => ({ ...DEFAULT_CONFIG, [key]: value });

const everyFieldValue = FIELDS_B.flatMap((field) => allValues(field).map((value) => [field.key, value] as const));

describe("preset codes", () => {
  test("the default preset code never changes (append-only field table)", () => {
    expect(encode(DEFAULT_CONFIG)).toBe("aOtf7KZr2Cdk");
  });

  test.each(everyFieldValue)("%s = %s round-trips", (key, value) => {
    const cfg = withValue(key, value);

    expect(decode(encode(cfg))).toStrictEqual(cfg);
  });

  test("random configs round-trip", () => {
    const random = seededRandom(42);
    for (let i = 0; i < 1000; i++) {
      const cfg = randomConfig(random);

      expect(decode(encode(cfg))).toStrictEqual(cfg);
    }
  });

  test.each(FIELDS_B.map((field) => [field.key, field] as const))("%s bit width fits every value", (_, field) => {
    expect(allValues(field).length).toBeLessThanOrEqual(2 ** field.bits);
  });

  test.each(["", "a", "b", "c123", "a12-4", "a zz", `a${"z".repeat(20)}`])("malformed code %j is rejected", (code) => {
    expect(decode(code)).toBeUndefined();
    expect(isPresetCode(code)).toBe(false);
  });

  test("look fields give a b code that round-trips", () => {
    const cfg = { ...DEFAULT_CONFIG, type: "tufte", shape: "metro", ...LOOK_PALETTES.riso } as const;
    const code = encode(cfg);

    expect(code.startsWith("b")).toBe(true);
    expect(decode(code)).toStrictEqual(cfg);
  });

  test("a codes still decode, with every look field at its default", () => {
    const cfg = decode("a1b2C3d4E5f6");

    expect(cfg).toMatchObject({ type: "default", shape: "default", scheme: "both", bgTone: "auto", band: "ink" });
    // Re-encoding normalises unknown indices, but a config without look fields stays an `a` code.
    expect(encode({ ...DEFAULT_CONFIG, ...cfg }).startsWith("a")).toBe(true);
  });

  test("a new font needs a b code; version a keeps its font lists", () => {
    const code = encode({ ...DEFAULT_CONFIG, fontSans: "inter-tight" });

    expect(code.startsWith("b")).toBe(true);
    expect(decode(code)?.fontSans).toBe("inter-tight");
    // The same bits under the `a` letter are an index past the end of version a's list: the default font.
    expect(decode(`a${code.slice(1)}`)?.fontSans).toBe("system");
  });

  test("an unknown index falls back to that field's default", () => {
    // style uses the lowest 4 bits; index 15 doesn't exist. Every other field is index 0.
    expect(decode("aF")).toMatchObject({ style: DEFAULT_CONFIG.style, brandHue: 0 });
  });

  test("encode rejects off-grid values", () => {
    expect(() => encode({ ...DEFAULT_CONFIG, brandHue: 7 })).toThrow(RangeError);
    expect(() => encode(withValue("style", "nope"))).toThrow(RangeError);
  });
});
