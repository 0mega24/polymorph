import { variants } from "../../lib/variants.ts";
import { DRAG_OFFSET } from "../dialog/dialog.styles.ts";

// Each side pads the screen edges it touches with at least the safe-area inset (notch, home indicator).
// start/end are logical, so the inset they need flips with the text direction.
export const sheetVariants = variants({
  base: [
    "fixed z-50 flex flex-col gap-4 overflow-y-auto overscroll-contain bg-background p-6 text-foreground shadow-lg outline-none",
  ],
  variants: {
    side: {
      top: "inset-x-0 top-0 max-h-(--sheet-h) border-b pt-safe-6 px-safe-6",
      bottom: ["inset-x-0 bottom-0 max-h-(--sheet-h) rounded-t-xl border-t px-safe-6 pb-safe-6", DRAG_OFFSET],
      start: [
        "inset-y-0 start-0 w-3/4 max-w-(--sheet-w) border-e pt-safe-6 pb-safe-6",
        "ps-[max(1.5rem,env(safe-area-inset-left))] rtl:ps-[max(1.5rem,env(safe-area-inset-right))]",
      ],
      end: [
        "inset-y-0 end-0 w-3/4 max-w-(--sheet-w) border-s pt-safe-6 pb-safe-6",
        "pe-[max(1.5rem,env(safe-area-inset-right))] rtl:pe-[max(1.5rem,env(safe-area-inset-left))]",
      ],
    },
    // Sets both variables; each side reads the one it needs. Width: start/end. Max height: top/bottom.
    size: {
      sm: "[--sheet-h:50dvh] [--sheet-w:20rem]",
      md: "[--sheet-h:90dvh] [--sheet-w:24rem]",
      lg: "[--sheet-h:100dvh] [--sheet-w:40rem]",
    },
    // After side and size so it wins the class merge.
    fullScreen: {
      true: "inset-0 max-h-none w-full max-w-none rounded-none border-0 pt-safe-6 px-safe-6 pb-safe-6",
    },
  },
  defaultVariants: { side: "end", size: "md" },
});
