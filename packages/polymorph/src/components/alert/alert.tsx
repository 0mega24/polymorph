import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { alertVariants } from "./alert.styles.ts";

export type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants>;

export function Alert(ownProps: AlertProps): ReactElement {
  const { className, variant, ...props } = getDefaults("Alert", ownProps);
  return <div data-slot="alert" role="alert" className={alertVariants({ variant, className })} {...props} />;
}

export function AlertTitle(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("AlertTitle", ownProps);
  return (
    <div
      data-slot="alert-title"
      className={cn("col-start-2 min-h-4 font-medium tracking-tight wrap-anywhere", className)}
      {...props}
    />
  );
}

export function AlertDescription(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("AlertDescription", ownProps);
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid justify-items-start gap-1 text-sm wrap-anywhere text-muted-foreground [&_p]:leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}
