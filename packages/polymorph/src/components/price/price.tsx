import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type PriceProps = Omit<ComponentProps<"p">, "children"> & {
  amount: ReactNode;
  /** Small text after the amount, e.g. "per month". */
  note?: ReactNode;
};

export function Price(ownProps: PriceProps): ReactElement {
  const { className, amount, note, ...props } = getDefaults("Price", ownProps);
  return (
    <p data-slot="price" className={cn("flex flex-wrap items-baseline gap-x-2", className)} {...props}>
      <span data-slot="price-amount" className="font-numeral text-3xl leading-none font-semibold">
        {amount}
      </span>
      {note === undefined ? null : (
        <span data-slot="price-note" className="text-sm text-muted-foreground">
          {note}
        </span>
      )}
    </p>
  );
}
