// Copy to src/components/<name>/<name>.tsx; replace `name`/`Name`. A display component (no state) renders on the
// server with getDefaults. For state, effects or Radix: add "use client" and use useDefaults from defaults.ts.
import type { ComponentProps, ReactElement } from "react";

import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { nameVariants } from "./name.styles.ts";

export type NameProps = ComponentProps<"div"> & VariantProps<typeof nameVariants>;

/** One line: what Name is for. */
export function Name(ownProps: NameProps): ReactElement {
  const { className, variant, ...props } = getDefaults("Name", ownProps);
  return <div data-slot="name" className={nameVariants({ variant, className })} {...props} />;
}
