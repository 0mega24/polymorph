import type { ComponentProps, ReactElement, ReactNode } from "react";

import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { sectionRailVariants, sectionVariants } from "./section.styles.ts";

export type SectionProps = ComponentProps<"section"> & VariantProps<typeof sectionVariants>;

/** A full-width page band. `tone` picks the plain, alternate or inverted surface; padding follows the preset. */
export function Section(ownProps: SectionProps): ReactElement {
  const { className, tone, ...props } = getDefaults("Section", ownProps);
  return (
    <section
      data-slot="section"
      data-tone={tone ?? "default"}
      className={sectionVariants({ tone, className })}
      {...props}
    />
  );
}

export type SectionRailProps = Omit<ComponentProps<"div">, "children"> & {
  /** The label column; it stacks above the content when the preset's rail width is 0. */
  label: ReactNode;
  children?: ReactNode;
};

export function SectionRail(ownProps: SectionRailProps): ReactElement {
  const { className, label, children, ...props } = getDefaults("SectionRail", ownProps);
  const slots = sectionRailVariants();
  return (
    <div data-slot="section-rail" className={slots.root({ className })} {...props}>
      <div data-slot="section-rail-label" className={slots.label()}>
        {label}
      </div>
      <div data-slot="section-rail-content" className={slots.content()}>
        {children}
      </div>
    </div>
  );
}
