import { isDeepStrictEqual } from "node:util";

import { assert, bigInt, constantFrom, double, nat, oneof, pre, property, string, tuple } from "fast-check";
import { expect, test } from "vitest";

import { decode, encode } from "./codec.ts";
import { DEFAULT_CONFIG, FIELDS_B } from "./fields.ts";
import type { Field, PresetConfig } from "./fields.ts";

const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const BITS_B = FIELDS_B.reduce((sum, field) => sum + field.bits, 0);

const count = (field: Field): number => ("step" in field ? field.count : field.values.length);
const valueAt = (field: Field, index: number): string | number =>
  "step" in field ? Number((field.min + index * field.step).toFixed(6)) : (field.values[index] ?? "");
const allValues = (field: Field): (string | number)[] =>
  Array.from({ length: count(field) }, (_, index) => valueAt(field, index));

function toBase62(value: bigint): string {
  let out = "";
  for (let rest = value; rest > 0n; rest /= 62n) {
    out = ALPHABET.charAt(Number(rest % 62n)) + out;
  }
  return out;
}

const configFrom = (indices: number[]): PresetConfig => ({
  ...DEFAULT_CONFIG,
  ...Object.fromEntries(FIELDS_B.map((field, i) => [field.key, valueAt(field, indices[i] ?? 0)])),
});

/** A valid config: one in-range index per field of the current version. */
const validConfig = tuple(...FIELDS_B.map((field) => nat({ max: count(field) - 1 }))).map((indices) =>
  configFrom(indices),
);
const base62 = string({ unit: constantFrom(...ALPHABET.split("")), maxLength: 16 });
const base62Head = string({ unit: constantFrom(...ALPHABET.split("")), minLength: 1, maxLength: 16 });
const anyCode = oneof(
  string(),
  base62.map((digits) => `a${digits}`),
  base62.map((digits) => `b${digits}`),
);
const otherVersion = string({ minLength: 1, maxLength: 1 }).filter((char) => char !== "a" && char !== "b");
const notBase62 = string({ minLength: 1, maxLength: 1 }).filter((char) => !ALPHABET.includes(char));
const badCharCode = tuple(constantFrom("a", "b"), base62, notBase62, base62).map((parts) => parts.join(""));
const tooWide = bigInt({ min: 2n ** BigInt(BITS_B), max: 2n ** BigInt(BITS_B + 40) });
const offValue = tuple(constantFrom(...FIELDS_B), oneof(double({ noNaN: true }), string()));

const reencode = (code: string): string => {
  const config = decode(code);
  return config === undefined ? "" : encode(config);
};

/** decode gives undefined, or a config that survives another encode and decode unchanged. */
function decodesStably(code: string): boolean {
  const config = decode(code);
  return config === undefined || isDeepStrictEqual(decode(encode(config)), config);
}

// encode accepts a number within 1e-9 of a grid step (float noise), so such a number is not off the grid.
const isNear = (value: unknown, valid: string | number): boolean =>
  valid === value || (typeof valid === "number" && typeof value === "number" && Math.abs(valid - value) < 1e-9);

function encodeOff([field, value]: [Field, string | number]): void {
  pre(!allValues(field).some((valid) => isNear(value, valid)));

  expect(() => encode({ ...DEFAULT_CONFIG, [field.key]: value })).toThrow(RangeError);
}

test("every valid config round-trips, and its code is canonical", async () => {
  await assert(
    property(validConfig, (config) => {
      const code = encode(config);

      expect(decode(code)).toStrictEqual(config);
      expect(reencode(code)).toBe(code);
    }),
  );
});

test("any string decodes to undefined or to a config that encodes and decodes to itself", async () => {
  await assert(property(anyCode, decodesStably));
});

test("an unknown version letter is rejected", async () => {
  await assert(
    property(otherVersion, base62Head, (version, digits) => {
      expect(decode(version + digits)).toBeUndefined();
    }),
  );
});

test("a character outside base62 is rejected", async () => {
  await assert(
    property(badCharCode, (code) => {
      expect(decode(code)).toBeUndefined();
    }),
  );
});

test("a number wider than the version's bit layout is rejected", async () => {
  await assert(
    property(tooWide, (packed) => {
      expect(decode(`b${toBase62(packed)}`)).toBeUndefined();
    }),
  );
});

test("encode rejects a value off a range field's grid or outside a list field", async () => {
  await assert(property(offValue, encodeOff));
});
