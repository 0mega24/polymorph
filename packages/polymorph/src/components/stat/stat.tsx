import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type StatProps = Omit<ComponentProps<"div">, "children"> & {
  /** The figure. */
  value: ReactNode;
  label: ReactNode;
  /** A change next to the label, e.g. `+12%`. */
  trend?: ReactNode;
  /** The figure's size: `sm` for a panel, `md` (default), `lg` for a display number that follows the container. */
  size?: "sm" | "md" | "lg";
  /** Where the label sits relative to the figure. */
  labelPosition?: "top" | "bottom";
  /** Extra content under the label, such as a Sparkline. */
  children?: ReactNode;
};

const SIZES = {
  sm: "text-[1.625rem] leading-none",
  md: "text-4xl leading-none",
  lg: "text-[clamp(2.875rem,6.4cqi,6rem)] leading-[0.95]",
} as const;

export function Stat(ownProps: StatProps): ReactElement {
  const {
    className,
    value,
    label,
    trend,
    size = "md",
    labelPosition = "bottom",
    children,
    ...props
  } = getDefaults("Stat", ownProps);
  return (
    <div data-slot="stat" data-size={size} className={cn("flex min-w-0 flex-col gap-2", className)} {...props}>
      <span data-slot="stat-value" className={cn("font-numeral font-semibold wrap-break-word", SIZES[size])}>
        {value}
      </span>
      <p
        className={cn(
          "flex flex-wrap items-baseline gap-x-2 text-sm text-muted-foreground",
          labelPosition === "top" && "order-first",
        )}
      >
        <span data-slot="stat-label">{label}</span>
        {trend === undefined ? null : (
          <span data-slot="stat-trend" className="font-numeral font-medium text-foreground">
            {trend}
          </span>
        )}
      </p>
      {children}
    </div>
  );
}
