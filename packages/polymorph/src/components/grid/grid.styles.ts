import { variants } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";

// The class maps are the source; the components join them with cn (no recipe call), the recipe is for apps.
// As many columns as fit at --grid-min each; min(100%, …) keeps one column from overflowing narrow screens.
export const gridBase = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--grid-min)),1fr))]";
export const gridMin = {
  xs: "[--grid-min:10rem]",
  sm: "[--grid-min:14rem]",
  md: "[--grid-min:18rem]",
  lg: "[--grid-min:24rem]",
  xl: "[--grid-min:32rem]",
};
export const gridGap = { ...gapScale, gutter: "gap-[var(--pm-gutter,1rem)]" };
export const gridDefaults = { min: "md", gap: "gutter" } as const;

export const gridVariants = /* @__PURE__ */ variants({
  base: gridBase,
  variants: { min: gridMin, gap: gridGap },
  defaultVariants: gridDefaults,
});
