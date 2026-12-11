import { variants } from "../../lib/variants.ts";
import { gapScale } from "../stack/gap.styles.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
// The sidebar keeps its width; the content takes the rest but wraps below once it would drop under the minimum.
// Classes are written out in full so Tailwind's scanner finds them.
export const sidebarLayoutBase = "flex flex-wrap [--sidebar-layout-content-min:50%]";
export const sidebarLayoutSide = {
  start: [
    "*:first:min-w-0 *:first:grow *:first:basis-(--sidebar-layout-width)",
    "*:last:min-w-(--sidebar-layout-content-min) *:last:grow-999 *:last:basis-0",
  ],
  end: [
    "*:last:min-w-0 *:last:grow *:last:basis-(--sidebar-layout-width)",
    "*:first:min-w-(--sidebar-layout-content-min) *:first:grow-999 *:first:basis-0",
  ],
};
export const sidebarLayoutWidth = {
  sm: "[--sidebar-layout-width:12rem]",
  md: "[--sidebar-layout-width:16rem]",
  lg: "[--sidebar-layout-width:20rem]",
};
export const sidebarLayoutDefaults = { side: "start", width: "md", gap: "md" } as const;

export const sidebarLayoutVariants = /* @__PURE__ */ variants({
  base: sidebarLayoutBase,
  variants: { side: sidebarLayoutSide, width: sidebarLayoutWidth, gap: gapScale },
  defaultVariants: sidebarLayoutDefaults,
});
