import type { ComponentProps, ReactElement } from "react";

import { Slot } from "../../lib/slot.tsx";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { headingVariants } from "./heading.styles.ts";

export type HeadingProps = Omit<ComponentProps<"h2">, "color"> &
  VariantProps<typeof headingVariants> & {
    /** The semantic level, `h1` to `h6`. Independent of the visual `size`. */
    // oxlint-disable-next-line no-magic-numbers -- the six heading levels
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    /** Render the child element instead of a heading. */
    asChild?: boolean;
  };

/** A heading in the preset's type paradigm: family, weight, tracking and case from the type, sizes from `size`. */
export function Heading(ownProps: HeadingProps): ReactElement {
  const { className, level = 2, size, asChild = false, ...props } = getDefaults("Heading", ownProps);
  const Comp = asChild ? Slot : (`h${level}` as const);
  return (
    <Comp
      data-slot="heading"
      data-size={size ?? "section"}
      className={headingVariants({ size, className })}
      {...props}
    />
  );
}
