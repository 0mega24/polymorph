import { variants } from "../../lib/variants.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
export const frameBase = "relative flex overflow-hidden *:size-full *:object-cover";
export const frameRatio = {
  "1/1": "aspect-square",
  "4/3": "aspect-4/3",
  "3/2": "aspect-3/2",
  "16/9": "aspect-video",
  "21/9": "aspect-21/9",
  "3/4": "aspect-3/4",
  "9/16": "aspect-9/16",
};
export const frameDefaults = { ratio: "16/9" } as const;

export const frameVariants = /* @__PURE__ */ variants({
  base: frameBase,
  variants: { ratio: frameRatio },
  defaultVariants: frameDefaults,
});
