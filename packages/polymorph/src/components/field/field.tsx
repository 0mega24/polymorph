"use client";

import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Label } from "../label/label.tsx";
import { fieldVariants } from "./field.styles.ts";

export type FieldProps = ComponentProps<"fieldset"> & VariantProps<typeof fieldVariants>;

/** One form field: label, control, description and error. `orientation="responsive"` reflows with its FieldGroup. */
export function Field(ownProps: FieldProps): ReactElement {
  const { className, orientation = "vertical", ...props } = useDefaults("Field", ownProps);
  return (
    <fieldset
      data-slot="field"
      data-orientation={orientation}
      className={fieldVariants({ orientation, className })}
      {...props}
    />
  );
}

export type FieldContentProps = ComponentProps<"div">;

/** Stacks a label and description beside a checkbox, radio or switch. */
export function FieldContent(ownProps: FieldContentProps): ReactElement {
  const { className, ...props } = useDefaults("FieldContent", ownProps);
  return (
    <div
      data-slot="field-content"
      className={cn("group/field-content flex flex-1 flex-col gap-1.5 leading-snug", className)}
      {...props}
    />
  );
}

export type FieldLabelProps = ComponentProps<typeof Label>;

export function FieldLabel(ownProps: FieldLabelProps): ReactElement {
  const { className, ...props } = useDefaults("FieldLabel", ownProps);
  return (
    <Label
      data-slot="field-label"
      className={cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        // A label wrapping a whole field becomes a selectable card.
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4",
        "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10",
        className,
      )}
      {...props}
    />
  );
}

export type FieldDescriptionProps = ComponentProps<"p">;

export function FieldDescription(ownProps: FieldDescriptionProps): ReactElement {
  const { className, ...props } = useDefaults("FieldDescription", ownProps);
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance",
        "last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5",
        "[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className,
      )}
      {...props}
    />
  );
}
