import { variants } from "../../lib/variants.ts";

// Translucent presets make --popover see-through; the blur keeps what's underneath from competing with the text.
export const popoverVariants = variants({
  base: [
    "z-50 w-72 max-w-(--radix-popover-content-available-width) origin-(--radix-popover-content-transform-origin)",
    "rounded-md border bg-popover p-4 text-popover-foreground shadow-md backdrop-blur-(--pm-surface-blur) outline-none",
  ],
});
