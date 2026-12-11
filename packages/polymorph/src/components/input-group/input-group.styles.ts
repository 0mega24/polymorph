import { variants } from "../../lib/variants.ts";

export const inputGroupVariants = variants({
  base: [
    "group/input-group relative flex w-full min-w-0 items-center rounded-control border border-input shadow-xs transition-[color,box-shadow] outline-none dark:bg-input/30",
    "has-[>[data-align=inline-end]]:[&>input]:pe-2 has-[>[data-align=inline-start]]:[&>input]:ps-2",
    "has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
    "has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",
    "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50",
    "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40",
  ],
});

export const inputGroupAddonVariants = variants({
  base: [
    "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none",
    "group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  ],
  variants: {
    align: {
      "inline-start": "order-first ps-3 has-[>button]:ps-1.5 has-[>kbd]:ps-2",
      "inline-end": "order-last pe-3 has-[>button]:pe-1.5 has-[>kbd]:pe-2",
      "block-start":
        "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
      "block-end": "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3",
    },
  },
  defaultVariants: { align: "inline-start" },
});

// Small buttons inside the field keep their visual size and get an invisible 24px/44px tap area instead.
export const inputGroupButtonVariants = variants({
  base: "hit-area flex items-center gap-2 text-sm shadow-none pointer-coarse:min-h-0",
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 [&>svg:not([class*='size-'])]:size-3.5",
      sm: "h-8 gap-1.5 rounded-control px-2.5",
      "icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0",
      "icon-sm": "size-8 p-0",
    },
  },
  defaultVariants: { size: "xs" },
});
