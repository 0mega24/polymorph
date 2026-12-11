import { variants } from "../../lib/variants.ts";

export const toggleVariants = variants({
  base: [
    "inline-flex items-center justify-center gap-2 rounded-control text-sm font-medium whitespace-nowrap",
    "transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground",
    "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    // Touch screens get a 44px target; mouse/keyboard keeps the denser desktop size.
    "pointer-coarse:min-h-11 pointer-coarse:min-w-11",
  ],
  variants: {
    variant: {
      default: "bg-transparent",
      outline: "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground",
      // Joined options with an inverted selected state (the group joins the items).
      segmented:
        "border border-input bg-transparent data-[state=on]:bg-foreground data-[state=on]:text-background hover:data-[state=on]:bg-foreground hover:data-[state=on]:text-background",
      // Separate pills.
      chip: "rounded-chip border border-input bg-transparent data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background hover:data-[state=on]:bg-foreground hover:data-[state=on]:text-background",
      // A colour dot; the item's `color` prop paints it, the selected one gets a ring.
      swatch:
        "rounded-marker border border-input p-0 hover:opacity-90 data-[state=on]:ring-2 data-[state=on]:ring-foreground data-[state=on]:ring-offset-2 data-[state=on]:ring-offset-background",
    },
    size: {
      sm: "h-8 min-w-8 px-1.5",
      md: "h-9 min-w-9 px-2",
      lg: "h-10 min-w-10 px-2.5",
    },
  },
  compoundVariants: [
    { variant: "swatch", size: "sm", class: "size-6 min-w-6 px-0" },
    { variant: "swatch", size: "md", class: "size-8 min-w-8 px-0" },
    { variant: "swatch", size: "lg", class: "size-10 min-w-10 px-0" },
  ],
  defaultVariants: { variant: "default", size: "md" },
});
