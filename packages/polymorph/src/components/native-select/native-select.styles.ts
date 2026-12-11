import { variants } from "../../lib/variants.ts";
import { controlHeight, textControl } from "../input/input.styles.ts";

export const nativeSelectVariants = variants({
  base: [...textControl, controlHeight, "appearance-none py-2 pe-9"],
  variants: {
    size: {
      sm: "h-8 py-1",
      md: "",
    },
  },
  defaultVariants: { size: "md" },
});
