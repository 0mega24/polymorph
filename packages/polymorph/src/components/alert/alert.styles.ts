import { variants } from "../../lib/variants.ts";

export const alertVariants = variants({
  base: [
    // A leading svg (e.g. <Icon name="info" />) gets its own column; without one, the text spans the width.
    "relative grid w-full grid-cols-[0_minmax(0,1fr)] items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm",
    "has-[>svg]:grid-cols-[calc(var(--spacing)*4)_minmax(0,1fr)] has-[>svg]:gap-x-3",
    "[&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  ],
  variants: {
    variant: {
      default: "bg-card text-card-foreground",
      destructive: "bg-card text-destructive *:data-[slot=alert-description]:text-destructive",
    },
  },
  defaultVariants: { variant: "default" },
});
