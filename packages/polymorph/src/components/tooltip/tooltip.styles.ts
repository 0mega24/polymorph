import { variants } from "../../lib/variants.ts";

export const tooltipVariants = variants({
  slots: {
    content: [
      "z-50 w-fit max-w-(--radix-tooltip-content-available-width) origin-(--radix-tooltip-content-transform-origin)",
      "rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background pointer-coarse:text-sm",
    ],
    arrow: "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground",
  },
});
