import { DEFAULT_CONFIG, FIELDS_A, FIELDS_B } from "./fields.ts";
import type { Field, PresetConfig, Range } from "./fields.ts";

// Code = version letter + base62 of the bit-packed field indices (first field in the lowest bits).
const ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const BASE = 62n;
const VERSIONS: Readonly<Record<string, readonly Field[]>> = { a: FIELDS_A, b: FIELDS_B };
const CURRENT = "b";

type IndexOf = (key: keyof PresetConfig) => number | undefined;

const fieldCount = (field: Field): number => ("step" in field ? field.count : field.values.length);

const listValue = <Value>(values: readonly Value[], index: number | undefined, fallback: Value): Value =>
  index === undefined ? fallback : (values[index] ?? fallback);

const rangeValue = (range: Range, index: number | undefined, fallback: number): number =>
  index === undefined || index >= range.count ? fallback : Number((range.min + index * range.step).toFixed(6));

/** Builds a config from field indices; missing or unknown indices fall back to the default value. */
function fromIndices(fields: readonly Field[], at: IndexOf): PresetConfig {
  const values = fields.map((field): [string, string | number] => {
    const index = at(field.key);
    const fallback = DEFAULT_CONFIG[field.key];
    return [
      field.key,
      "step" in field ? rangeValue(field, index, Number(fallback)) : listValue(field.values, index, fallback),
    ];
  });
  return { ...DEFAULT_CONFIG, ...Object.fromEntries(values) };
}

function indexOf(field: Field, value: string | number): number {
  if (!("step" in field)) {
    return field.values.indexOf(value);
  }
  if (typeof value !== "number") {
    return -1;
  }
  const index = Math.round((value - field.min) / field.step);
  const onGrid = Math.abs(field.min + index * field.step - value) < 1e-9;
  return index >= 0 && index < field.count && onGrid ? index : -1;
}

function toBase62(value: bigint): string {
  let digits = "";
  let rest = value;
  do {
    digits = ALPHABET.charAt(Number(rest % BASE)) + digits;
    rest /= BASE;
  } while (rest > 0n);
  return digits;
}

function fromBase62(digits: string): bigint | undefined {
  let value = 0n;
  for (const char of digits) {
    const digit = ALPHABET.indexOf(char);
    if (digit === -1) {
      return undefined;
    }
    value = value * BASE + BigInt(digit);
  }
  return value;
}

/** Writes the oldest version that can hold the config, so presets without look fields keep their `a` code. */
export function encode(config: PresetConfig): string {
  const indices = FIELDS_B.map((field) => {
    const index = indexOf(field, config[field.key]);
    if (index < 0) {
      throw new RangeError(`Invalid preset value for ${field.key}: ${String(config[field.key])}`);
    }
    return index;
  });
  // Version b is needed for a look field, or for a font that version a's shorter lists don't have.
  const usesB = indices.some((index, i) => {
    const old = FIELDS_A[i];
    return old === undefined ? index !== 0 : index >= fieldCount(old);
  });
  let packed = 0n;
  let shift = 0n;
  for (const [i, field] of (usesB ? FIELDS_B : FIELDS_A).entries()) {
    packed |= BigInt(indices[i] ?? 0) << shift;
    shift += BigInt(field.bits);
  }
  return (usesB ? CURRENT : "a") + toBase62(packed);
}

function unpack(packed: bigint, fields: readonly Field[]): Map<keyof PresetConfig, number> {
  const indices = new Map<keyof PresetConfig, number>();
  let shift = 0n;
  for (const field of fields) {
    indices.set(field.key, Number((packed >> shift) & ((1n << BigInt(field.bits)) - 1n)));
    shift += BigInt(field.bits);
  }
  return indices;
}

/** Returns undefined for anything that isn't a well-formed code. Unknown indices fall back to the default value. */
export function decode(code: string): PresetConfig | undefined {
  const fields = VERSIONS[code.slice(0, 1)];
  const packed = fromBase62(code.slice(1));
  if (fields === undefined || code.length < 2 || packed === undefined) {
    return undefined;
  }
  const totalBits = fields.reduce((sum, field) => sum + field.bits, 0);
  if (packed >> BigInt(totalBits) !== 0n) {
    return undefined;
  }
  const indices = unpack(packed, fields);
  return fromIndices(fields, (key) => indices.get(key));
}

export function isPresetCode(code: string): boolean {
  return decode(code) !== undefined;
}

/** A random valid config, for "shuffle". Pass your own `random` for reproducible results. */
export function randomConfig(random: () => number = Math.random): PresetConfig {
  const counts = new Map(FIELDS_B.map((field) => [field.key, fieldCount(field)]));
  return fromIndices(FIELDS_B, (key) => Math.floor(random() * (counts.get(key) ?? 1)));
}
