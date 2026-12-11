// Fixed presets covering the extremes. Used by Storybook's toolbar and the preset sweep test.
import { DEFAULT_CONFIG, encode } from "../packages/polymorph/src/preset/index.ts";
import type { PresetConfig } from "../packages/polymorph/src/preset/index.ts";

const preset = (overrides: Partial<PresetConfig>) => encode({ ...DEFAULT_CONFIG, ...overrides });

export const presets: Record<string, string> = {
  Default: preset({}),
  "High contrast": preset({ contrast: "high" }),
  Neutral: preset({ brandChroma: 0, neutralChroma: 0 }),
  "Vivid yellow": preset({ brandHue: 100, brandChroma: 0.3 }),
  "Vivid green": preset({ brandHue: 150, brandChroma: 0.3 }),
  "Warm red": preset({
    brandHue: 25,
    brandChroma: 0.2,
    neutralHue: 40,
    neutralChroma: 0.03,
    accent: "complementary",
    chart: "warm",
  }),
  "Sharp compact": preset({ radius: 0, density: "compact", border: 2, shadow: "none" }),
  "Round comfortable": preset({ radius: 1.5, density: "comfortable", shadow: "strong" }),
  "Inverted menus": preset({ surface: "inverted-translucent", style: "bold" }),
  "Large type": preset({ fontScale: 1.25, style: "editorial", fontHeading: "lora" }),
  "Small type": preset({ fontScale: 0.875, style: "crisp" }),
  "Cool triadic": preset({ brandHue: 280, brandChroma: 0.24, accent: "triadic", chart: "cool" }),
};
