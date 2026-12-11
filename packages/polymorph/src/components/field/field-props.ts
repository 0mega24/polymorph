type FieldState = {
  /** The field has a description (FieldDescription) the control must point to. */
  description?: boolean;

  /** The field shows an error (FieldError); the control is then invalid. */
  error?: boolean;
};

export type FieldAttributes = {
  label: { htmlFor: string };
  control: { id: string; "aria-describedby"?: string; "aria-invalid"?: true };
  description: { id: string };
  error: { id: string };
};

/**
 * The attributes that tie a label, a control, a description and an error together, from one id.
 * A pure helper: no context, so it works in a server component.
 *
 * @example
 * const f = fieldProps("email", { error: true });
 * <FieldLabel {...f.label}>Email</FieldLabel>
 * <Input {...f.control} />
 * <FieldError {...f.error}>Not an email.</FieldError>
 */
export function fieldProps(id: string, { description = false, error = false }: FieldState = {}): FieldAttributes {
  const describedBy = [description ? `${id}-description` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return {
    label: { htmlFor: id },
    control: {
      id,
      ...(describedBy === "" ? {} : { "aria-describedby": describedBy }),
      ...(error ? { "aria-invalid": true as const } : {}),
    },
    description: { id: `${id}-description` },
    error: { id: `${id}-error` },
  };
}
