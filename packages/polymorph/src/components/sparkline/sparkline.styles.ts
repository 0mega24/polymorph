import { variants } from "../../lib/variants.ts";

// The class maps are the source; the component joins them with cn (no recipe call), the recipe is for apps.
export const sparklineBase = "h-8 w-full max-w-60";
export const sparklineDefaults = { tone: "default" } as const;

export const sparklineTone = {
  default: "text-foreground",
  brand: "text-brand",
  signal: "text-signal",
  muted: "text-muted-foreground",
};

export const sparklineVariants = /* @__PURE__ */ variants({
  base: sparklineBase,
  variants: { tone: sparklineTone },
  defaultVariants: sparklineDefaults,
});
