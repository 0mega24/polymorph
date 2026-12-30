import { variants } from "../../lib/variants.ts";

// One grid, four arrangements, all from viewport size classes:
//   compact  (< 600px):    header / main / bottom tab bar
//   medium   (600–1199px): icon rail | header / main
//   large    (≥ 1200px):   sidebar | header / main
//   wide     (≥ 2400px):   sidebar | header / main | inspector (when an aside is present)
export const appShellVariants = variants({
  slots: {
    root: [
      "grid min-h-dvh bg-background text-foreground",
      "grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto] [grid-template-areas:'header'_'main'_'nav']",
      "medium:grid-cols-[auto_minmax(0,1fr)] medium:grid-rows-[auto_1fr] medium:[grid-template-areas:'nav_header'_'nav_main']",
      "wide:has-[>[data-slot=app-shell-aside]]:grid-cols-[auto_minmax(0,1fr)_minmax(18rem,24rem)]",
      "wide:has-[>[data-slot=app-shell-aside]]:[grid-template-areas:'nav_header_aside'_'nav_main_aside']",
    ],
    header: [
      "sticky top-0 z-20 flex min-h-14 items-center gap-3 border-b bg-background/85 backdrop-blur [grid-area:header]",
      "pt-safe px-safe-4",
    ],
    main: "min-w-0 [grid-area:main]",
    nav: [
      "z-20 [grid-area:nav]",
      // Phone: bottom tab bar above the home indicator.
      "sticky bottom-0 flex border-t bg-background/95 pb-safe backdrop-blur",
      // Tablet / landscape phone: icon rail.
      "medium:top-0 medium:h-dvh medium:w-20 medium:flex-col medium:gap-1 medium:border-e medium:border-t-0 medium:pt-safe-3 medium:pb-3",
      // Laptop and up: full sidebar with labels beside icons.
      "large:w-64 large:px-3",
    ],
    navItem: [
      "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-md text-xs font-medium",
      "text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
      "aria-[current=page]:text-primary",
      "medium:mx-2 medium:min-h-16 medium:flex-none",
      "large:mx-0 large:min-h-10 large:flex-row large:justify-start large:gap-3 large:px-3 large:text-sm",
      "large:aria-[current=page]:bg-accent large:aria-[current=page]:text-accent-foreground",
    ],
    navIcon: "text-xl large:text-base",
    aside: "hidden min-w-0 border-s [grid-area:aside] wide:block",
  },
});
