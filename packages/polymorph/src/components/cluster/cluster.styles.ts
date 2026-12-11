import { variants } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
export const clusterBase = "flex flex-wrap";
export const clusterJustify = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
};
export const clusterAlign = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  baseline: "items-baseline",
  stretch: "items-stretch",
};
export const clusterDefaults = { gap: "sm", align: "center" } as const;

export const clusterVariants = /* @__PURE__ */ variants({
  base: clusterBase,
  variants: { gap: gapScale, justify: clusterJustify, align: clusterAlign },
  defaultVariants: clusterDefaults,
});
