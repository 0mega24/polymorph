import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { textControl } from "../input/input.styles.ts";

export type TextareaProps = ComponentProps<"textarea">;

/** Grows with its content (`field-sizing: content`) from a 64px minimum. */
export function Textarea(ownProps: TextareaProps): ReactElement {
  const { className, ...props } = getDefaults("Textarea", ownProps);
  return (
    <textarea
      data-slot="textarea"
      className={cn(textControl, "field-sizing-content min-h-16 py-2", className)}
      {...props}
    />
  );
}
