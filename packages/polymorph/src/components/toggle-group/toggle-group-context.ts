import { createContext } from "react";

import type { VariantProps } from "../../lib/variants.ts";
import type { toggleVariants } from "../toggle/toggle.styles.ts";

/** Variant and size a ToggleGroup hands to its items; set on the group, they win over the item's own. */
export type ToggleGroupStyle = VariantProps<typeof toggleVariants>;

export const ToggleGroupContext = createContext<ToggleGroupStyle>({});
