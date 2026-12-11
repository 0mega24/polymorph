import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";

export type EyebrowProps = ComponentProps<"p"> & {
  /** Render the child element instead of a `<p>`. */
  asChild?: boolean;
};

/** The small label above a heading or section; family, size and case come from the preset's eyebrow variables. */
export function Eyebrow(ownProps: EyebrowProps): ReactElement {
  const { className, asChild = false, ...props } = getDefaults("Eyebrow", ownProps);
  const Comp = asChild ? Slot : "p";
  return <Comp data-slot="eyebrow" className={cn("eyebrow", className)} {...props} />;
}
