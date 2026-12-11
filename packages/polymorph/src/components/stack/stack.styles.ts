import { variants } from "../../lib/variants.ts";
import { gapScale } from "./gap.styles.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
export const stackBase = "flex flex-col";
export const stackDefaults = { gap: "md" } as const;

export const stackVariants = /* @__PURE__ */ variants({
  base: stackBase,
  variants: { gap: gapScale },
  defaultVariants: stackDefaults,
});
