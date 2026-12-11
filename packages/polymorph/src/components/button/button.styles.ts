import { variants } from "../../lib/variants.ts";

export const buttonVariants = variants({
  base: [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-control text-sm font-medium whitespace-nowrap",
    "transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50",
    // Touch screens get a 44×44px target; mouse/keyboard keeps the denser desktop size.
    "pointer-coarse:min-h-11 pointer-coarse:min-w-11",
  ],
  variants: {
    variant: {
      // `button` is the brand fill; sections and tiles re-point --pm-button* to invert it.
      default: "bg-button text-button-foreground hover:bg-button/90",
      // Look shapes make outline buttons transparent with a currentColor border (--pm-outline-*, --pm-button-line).
      outline:
        "border-(length:--pm-button-line,1px) border-(color:--pm-outline-border,var(--border)) bg-(color:--pm-outline-surface,var(--background)) hover:bg-accent hover:text-accent-foreground",
      ghost: "hover:bg-accent hover:text-accent-foreground",
      // For an action that deletes or cannot be undone.
      destructive:
        "bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
    },
    size: {
      sm: "h-8 px-3",
      md: "h-9 px-4",
      lg: "h-10 px-6",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});
