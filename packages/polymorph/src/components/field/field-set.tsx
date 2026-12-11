import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type FieldSetProps = ComponentProps<"fieldset">;

export function FieldSet(ownProps: FieldSetProps): ReactElement {
  const { className, ...props } = getDefaults("FieldSet", ownProps);
  return (
    <fieldset
      data-slot="field-set"
      className={cn(
        "flex min-w-0 flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className,
      )}
      {...props}
    />
  );
}

export type FieldLegendProps = ComponentProps<"legend"> & {
  /** `label` sizes the legend like a field label, for a fieldset that reads as one field. */
  variant?: "legend" | "label";
};

export function FieldLegend(ownProps: FieldLegendProps): ReactElement {
  const { className, variant = "legend", ...props } = getDefaults("FieldLegend", ownProps);
  return (
    <legend
      data-slot="field-legend"
      data-variant={variant}
      className={cn("mb-3 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base", className)}
      {...props}
    />
  );
}

export type FieldGroupProps = ComponentProps<"div">;

/** Stacks fields. It is the container that `Field orientation="responsive"` measures. */
export function FieldGroup(ownProps: FieldGroupProps): ReactElement {
  const { className, ...props } = getDefaults("FieldGroup", ownProps);
  return (
    <div
      data-slot="field-group"
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",
        className,
      )}
      {...props}
    />
  );
}
