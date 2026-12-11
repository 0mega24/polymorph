import { variants } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
// A lone child is the principal element; otherwise mark it with CoverCenter.
export const coverBase = "flex min-h-svh flex-col p-4 [&>:only-child]:my-auto";
export const coverDefaults = { gap: "md" } as const;

export const coverVariants = /* @__PURE__ */ variants({
  base: coverBase,
  variants: { gap: gapScale },
  defaultVariants: coverDefaults,
});
