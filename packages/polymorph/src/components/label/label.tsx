import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type LabelProps = ComponentProps<"label">;

export function Label(ownProps: LabelProps): ReactElement {
  const { className, ...props } = getDefaults("Label", ownProps);
  return (
    // oxlint-disable-next-line jsx-a11y/label-has-associated-control -- the caller passes htmlFor or a nested control
    <label
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
