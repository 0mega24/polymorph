import { variants } from "../../lib/variants.ts";

// DragHandle sets --pm-drag-y on the content and `data-dragging` while a pointer drags; without a handle the
// variable is unset and nothing moves. Shared with the bottom sheet.
export const DRAG_OFFSET =
  "translate-y-[var(--pm-drag-y,0px)] transition-[translate] duration-200 motion-reduce:transition-none data-dragging:transition-none";

/**
 * Dialog and AlertDialog. `sheet` is the compact form (bottom sheet, full-screen on short viewports);
 * `modal` is the expanded form (centred). Header and footer follow the form through `data-presentation`.
 */
export const dialogVariants = variants({
  slots: {
    // A later sibling overlay is a nested one: it must not dim twice. Same portal container only.
    overlay: [
      "peer/overlay fixed inset-0 z-50",
      "peer-data-[state=open]/overlay:bg-transparent peer-data-[state=open]/overlay:backdrop-blur-none",
    ],
    content: [
      "group/dialog fixed z-50 grid w-full gap-4 overflow-y-auto overscroll-contain bg-background text-foreground shadow-lg outline-none",
    ],
    header: [
      "flex flex-col gap-2 text-center group-data-[presentation=modal]/dialog:text-start",
      "group-data-[presentation=full]/dialog:text-start",
    ],
    // Sheet: full-width buttons stacked with the main action nearest the thumb. Modal: a row at the end.
    footer: [
      "flex flex-col-reverse gap-2",
      "group-data-[presentation=modal]/dialog:flex-row group-data-[presentation=modal]/dialog:justify-end",
      "group-data-[presentation=full]/dialog:flex-row group-data-[presentation=full]/dialog:justify-end",
    ],
    title: "text-lg leading-tight",
    description: "text-sm text-muted-foreground",
    close: [
      "absolute end-4 top-4 inline-flex size-8 items-center justify-center rounded-md text-muted-foreground",
      "transition-colors outline-none hover:bg-accent hover:text-accent-foreground",
      "focus-visible:ring-[3px] focus-visible:ring-ring/50 pointer-coarse:size-11",
    ],
  },
  variants: {
    backdrop: {
      dim: { overlay: "bg-background/80" },
      blur: { overlay: "bg-background/40 backdrop-blur-sm" },
      none: { overlay: "bg-transparent" },
    },
    presentation: {
      sheet: {
        content: [
          "inset-x-0 bottom-0 max-h-[90dvh] rounded-t-xl border-t pt-6 px-safe-6 pb-safe-6",
          DRAG_OFFSET,
          "short:top-0 short:max-h-none short:rounded-none short:border-t-0 short:pt-safe-6",
        ],
      },
      modal: { content: "inset-0 m-auto h-fit max-h-[85dvh] rounded-lg border p-6" },
      full: { content: "inset-0 rounded-none border-0 pt-safe-6 px-safe-6 pb-safe-6" },
    },
    // Modal width only; the sheet form stays full width.
    size: {
      sm: { content: "data-[presentation=modal]:max-w-[min(24rem,calc(100%-2rem))]" },
      md: { content: "data-[presentation=modal]:max-w-[min(32rem,calc(100%-2rem))]" },
      lg: { content: "data-[presentation=modal]:max-w-[min(48rem,calc(100%-2rem))]" },
    },
  },
  defaultVariants: { presentation: "sheet", backdrop: "dim", size: "md" },
});
