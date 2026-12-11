import { variants } from "../../lib/variants.ts";

// Alt and band re-point --muted-foreground so muted text inside stays legible on the changed surface, and
// --pm-button* so default buttons invert where the shape says so (alt) or always on a band (it can be the brand colour).
export const sectionVariants = variants({
  base: "@container/section py-section",
  variants: {
    tone: {
      default: "",
      alt: "bg-alt text-alt-foreground [--muted-foreground:var(--pm-alt-muted-foreground,color-mix(in_oklab,currentColor_65%,transparent))] [--pm-button-foreground:var(--pm-alt-button-foreground)] [--pm-button:var(--pm-alt-button)]",
      band: "bg-band text-band-foreground [--muted-foreground:var(--band-muted-foreground,color-mix(in_oklab,currentColor_65%,transparent))] [--pm-button-foreground:var(--band,var(--foreground))] [--pm-button:var(--band-foreground,var(--background))]",
    },
  },
  defaultVariants: { tone: "default" },
});

export const sectionRailVariants = variants({
  slots: {
    // Flex-wrap rather than a fixed grid: with --pm-rail-width at 0 the label's min-width becomes 100% and it stacks.
    root: "flex flex-wrap gap-x-10 gap-y-4",
    label: "w-rail max-w-full min-w-[max(0px,calc(100%-var(--pm-rail-width,0px)*1000))] shrink-0 pt-1.5",
    content: "min-w-0 flex-1 basis-[min(100%,20rem)]",
  },
});
