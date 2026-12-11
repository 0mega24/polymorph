import { variants } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
// Each child's basis is hugely negative above the threshold (→ one row) and hugely positive below it (→ one column).
export const switcherBase = "flex flex-wrap *:min-w-0 *:grow *:basis-[calc((var(--switcher-threshold)_-_100%)_*_999)]";
export const switcherThreshold = {
  medium: "[--switcher-threshold:var(--container-medium)]",
  expanded: "[--switcher-threshold:var(--container-expanded)]",
  large: "[--switcher-threshold:var(--container-large)]",
};
export const switcherDefaults = { threshold: "medium", gap: "md" } as const;

export const switcherVariants = /* @__PURE__ */ variants({
  base: switcherBase,
  variants: { threshold: switcherThreshold, gap: gapScale },
  defaultVariants: switcherDefaults,
});
