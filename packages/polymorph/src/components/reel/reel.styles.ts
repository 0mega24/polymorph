import { variants } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
export const reelBase = [
  // Scrolls inside itself, never widening the page.
  "flex max-w-full min-w-0 snap-x snap-mandatory overflow-x-auto overscroll-x-contain *:shrink-0 *:snap-start",
  // Room for the thin scrollbar mouse users get; touch keeps the native overlay scrollbar.
  "scrollbar-thin pointer-fine:pb-2",
];
export const reelItemWidth = {
  auto: "",
  sm: "*:w-48",
  md: "*:w-64",
  lg: "*:w-80",
};
export const reelDefaults = { gap: "md" } as const;

export const reelVariants = /* @__PURE__ */ variants({
  base: reelBase,
  variants: { itemWidth: reelItemWidth, gap: gapScale },
  defaultVariants: reelDefaults,
});
