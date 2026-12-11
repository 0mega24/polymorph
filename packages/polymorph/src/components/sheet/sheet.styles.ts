import { variants } from "../../lib/variants.ts";

// Each side pads the screen edges it touches with at least the safe-area inset (notch, home indicator).
// start/end are logical, so the inset they need flips with the text direction.
export const sheetVariants = variants({
  base: [
    "fixed z-50 flex flex-col gap-4 overflow-y-auto overscroll-contain bg-background p-6 text-foreground shadow-lg outline-none",
  ],
  variants: {
    side: {
      top: "inset-x-0 top-0 max-h-[90dvh] border-b pt-safe-6 px-safe-6",
      bottom: "inset-x-0 bottom-0 max-h-[90dvh] rounded-t-xl border-t px-safe-6 pb-safe-6",
      start: [
        "inset-y-0 start-0 w-3/4 max-w-sm border-e pt-safe-6 pb-safe-6",
        "ps-[max(1.5rem,env(safe-area-inset-left))] rtl:ps-[max(1.5rem,env(safe-area-inset-right))]",
      ],
      end: [
        "inset-y-0 end-0 w-3/4 max-w-sm border-s pt-safe-6 pb-safe-6",
        "pe-[max(1.5rem,env(safe-area-inset-right))] rtl:pe-[max(1.5rem,env(safe-area-inset-left))]",
      ],
    },
  },
  defaultVariants: { side: "end" },
});
