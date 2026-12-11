import { variants } from "../../lib/variants.ts";

export const emptyMediaVariants = variants({
  base: "mb-2 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  variants: {
    variant: {
      default: "bg-transparent",
      icon: "size-10 rounded-lg bg-muted text-foreground [&_svg]:size-6",
    },
  },
  defaultVariants: { variant: "default" },
});
