import { variants } from "../../lib/variants.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
// content-box: the measure applies to the content, so gutters never eat into the line length.
export const centerBase = "mx-auto box-content";
export const centerMeasure = {
  // A readable line length for running text.
  prose: "max-w-[70ch]",
  // App canvases use the width; capped only on the widest screens.
  content: "max-w-wide",
};
export const centerGutters = "px-[clamp(1rem,4vw,2rem)]";
export const centerDefaults = { measure: "prose", gutters: true } as const;

export const centerVariants = /* @__PURE__ */ variants({
  base: centerBase,
  variants: {
    measure: centerMeasure,
    gutters: { true: centerGutters, false: "" },
  },
  defaultVariants: centerDefaults,
});
