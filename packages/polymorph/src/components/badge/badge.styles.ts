import { variants } from "../../lib/variants.ts";

export const badgeVariants = variants({
  base: [
    "inline-flex w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded-chip border px-2 py-0.5",
    "text-xs font-medium whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
    "outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
    // Badges used as links get a full-size invisible tap area (which overflow-hidden would clip).
    "[a&]:hit-area [a&]:overflow-visible",
  ],
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
      secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
      destructive: [
        "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90",
        "focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40",
      ],
      // Tinted: a wash of the colour behind normal text.
      brand: "border-transparent bg-brand/20 text-foreground",
      signal: "border-transparent bg-signal/20 text-foreground",
      muted: "border-transparent bg-foreground/10 text-foreground",
      outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});
