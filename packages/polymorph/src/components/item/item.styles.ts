import { variants } from "../../lib/variants.ts";

export const itemVariants = variants({
  base: [
    // The item is its own container so ItemActions can sit beside the content when there is room, below it when not.
    "group/item @container/item flex flex-wrap items-center rounded-md border border-transparent text-sm",
    "transition-colors outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "[a]:hover:bg-accent/50",
    // Linked or button items are tap targets: at least 44px on touch screens.
    "pointer-coarse:min-h-11",
  ],
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border-border",
      muted: "bg-muted/50",
    },
    size: {
      default: "gap-4 p-4",
      sm: "gap-2.5 px-4 py-3",
      xs: "gap-2 px-2 py-1",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
});

export const itemMediaVariants = variants({
  base: [
    "flex shrink-0 items-center justify-center gap-2 [&_svg]:pointer-events-none",
    "group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start",
  ],
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-8 rounded-sm border bg-muted [&_svg:not([class*='size-'])]:size-4",
      image: "size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover",
    },
  },
  defaultVariants: { variant: "default" },
});
