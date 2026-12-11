import type { ComponentProps, ReactElement } from "react";

import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { badgeVariants } from "./badge.styles.ts";

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    /** Render the child element (e.g. a link) with badge styling instead of a `<span>`. */
    asChild?: boolean;
  };

/** A small label for status, counts or categories. */
export function Badge(ownProps: BadgeProps): ReactElement {
  const { className, variant, asChild = false, ...props } = getDefaults("Badge", ownProps);
  const Comp = asChild ? Slot : "span";
  return <Comp data-slot="badge" className={badgeVariants({ variant, className })} {...props} />;
}
