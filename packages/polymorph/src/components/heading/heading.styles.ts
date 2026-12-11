import { variants } from "../../lib/variants.ts";

// The sizes fluidly follow the nearest container (`cqi`) and the preset's heading scales.
export const headingVariants = variants({
  base: "heading-type",
  variants: {
    size: {
      display: "heading-display",
      title: "heading-title",
      section: "heading-section",
      item: "heading-item",
    },
  },
  defaultVariants: { size: "section" },
});
