import { variants } from "../../lib/variants.ts";

// Shape and colour both differ per state, so the dot still reads in greyscale.
export const statusBase = "inline-flex items-center gap-[0.5em]";
export const statusDot = "size-[0.625em] shrink-0 rounded-full";
const ring = "border-[0.125em] border-muted-foreground";

export const statusStates = {
  ok: ring,
  warn: "border-[0.125em] border-signal bg-linear-to-t from-signal from-50% to-transparent to-50%",
  down: "bg-signal",
  unknown: `${ring} border-dashed`,
  off: "h-[0.125em] rounded-none bg-muted-foreground opacity-50",
  pending: `${ring} bg-[radial-gradient(circle,var(--color-muted-foreground)_25%,transparent_30%)] animate-pm-pulse motion-reduce:animate-none`,
} as const;

// The component joins the maps with cn (no recipe call); the recipe is for apps.
export const statusVariants = /* @__PURE__ */ variants({
  base: statusDot,
  variants: { state: statusStates },
});
