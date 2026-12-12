import { Field, FieldDescription, FieldLabel, Input } from "@omega24/polymorph";
import { useId } from "react";
import type { ReactElement } from "react";

/** The field case of polymorph. Its own file: a component needs an id for each instance, and cases.tsx is data. */
export function PolymorphField(): ReactElement {
  const id = useId();
  return (
    <Field>
      <FieldLabel htmlFor={id}>Email</FieldLabel>
      <Input id={id} />
      <FieldDescription>We never share it.</FieldDescription>
    </Field>
  );
}
