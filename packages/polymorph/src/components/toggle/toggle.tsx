"use client";

import { Toggle as TogglePrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { toggleVariants } from "./toggle.styles.ts";

export type ToggleProps = ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>;

/** A two-state button (`aria-pressed`). Give icon-only toggles an `aria-label`. */
export function Toggle(ownProps: ToggleProps): ReactElement {
  const { className, variant, size, ...props } = useDefaults("Toggle", ownProps);
  return (
    <TogglePrimitive.Root data-slot="toggle" className={toggleVariants({ variant, size, className })} {...props} />
  );
}
