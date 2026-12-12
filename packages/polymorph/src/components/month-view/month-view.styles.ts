import { variants } from "../../lib/variants.ts";

// Under `@sm` the same markup is an agenda: every table part is a block; other-month cells, days without events
// (`data-empty`) and the header row are hidden.
export const monthViewClasses = {
  root: "@container w-full text-sm",
  table: "w-full table-fixed border-collapse @max-sm:block",
  section: "@max-sm:block",
  row: "@max-sm:block",
  weekday: "p-1 text-xs font-normal text-muted-foreground",
  day: "h-24 min-w-0 border p-1 align-top @max-sm:block @max-sm:h-auto @max-sm:data-empty:hidden @max-sm:border-x-0 @max-sm:border-t-0",
  empty: "@max-sm:hidden",
  number: "block text-xs text-muted-foreground @max-sm:hidden",
  fullDate: "sr-only @max-sm:not-sr-only @max-sm:block @max-sm:font-medium",
  events: "mt-1 flex flex-col gap-0.5",
} as const;

export const monthViewEventVariants = variants({
  base: [
    // `truncate` clips a `hit-area`, so the tap height is real padding: 24px with a mouse, 44px on touch.
    "block max-w-full truncate rounded-control border px-1.5 py-0.5 text-xs/5 font-medium no-underline outline-none",
    "pointer-coarse:py-[11px]",
    "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
  ],
  variants: {
    variant: {
      default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
      secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90",
      outline: "border-border text-foreground hover:bg-accent hover:text-accent-foreground",
      destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
    },
  },
  defaultVariants: { variant: "default" },
});
