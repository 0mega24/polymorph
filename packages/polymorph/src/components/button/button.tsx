import type { ComponentProps, ReactElement } from "react";

import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { buttonVariants } from "./button.styles.ts";

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Render the child element (e.g. a link) with button styling instead of a `<button>`. */
    asChild?: boolean;
  };

export function Button(ownProps: ButtonProps): ReactElement {
  const { className, variant, size, asChild = false, ...props } = getDefaults("Button", ownProps);
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
