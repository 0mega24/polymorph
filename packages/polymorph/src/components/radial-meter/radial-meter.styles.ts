import type { MeterRegion } from "./radial-meter-region.ts";

// Calm rule: one signal colour for everything that is not optimum.
export const regionStroke: Record<MeterRegion, string> = {
  optimum: "stroke-primary",
  suboptimum: "stroke-signal",
  "even-less-good": "stroke-signal",
};
