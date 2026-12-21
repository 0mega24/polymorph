export type MeterRegion = "optimum" | "suboptimum" | "even-less-good";

export type MeterRange = {
  min: number;
  max: number;
  low?: number | undefined;
  high?: number | undefined;
  optimum?: number | undefined;
};

const clamp = (value: number, lower: number, upper: number): number => Math.min(Math.max(value, lower), upper);

/** The value inside the range; a `max` below `min` counts as `min`. */
export function clampValue(value: number, min: number, max: number): number {
  return clamp(value, min, Math.max(min, max));
}

// The optimum lies below `low`: the further above `low`, the worse. The other side is this, mirrored.
function falling(current: number, low: number, high: number): MeterRegion {
  if (current <= low) {
    return "optimum";
  }
  return current <= high ? "suboptimum" : "even-less-good";
}

/** The same region the HTML `<meter>` picks (Blink `GetGaugeRegion`), so the ring and `<Meter>` agree. */
export function meterRegion(value: number, range: MeterRange): MeterRegion {
  const { min } = range;
  const max = Math.max(min, range.max);
  const current = clamp(value, min, max);
  const low = clamp(range.low ?? min, min, max);
  const high = clamp(range.high ?? max, low, max);
  const optimum = clamp(range.optimum ?? (min + max) / 2, min, max);

  if (optimum < low) {
    return falling(current, low, high);
  }
  if (optimum > high) {
    return falling(-current, -high, -low);
  }
  return current >= low && current <= high ? "optimum" : "suboptimum";
}
