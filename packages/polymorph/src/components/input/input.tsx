import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { controlHeight, textControl } from "./input.styles.ts";

export type InputProps = ComponentProps<"input">;

export function Input(ownProps: InputProps): ReactElement {
  const { className, ...props } = getDefaults("Input", ownProps);
  return (
    <input
      data-slot="input"
      className={cn(
        textControl,
        controlHeight,
        "py-1 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
