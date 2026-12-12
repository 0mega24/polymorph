import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { descriptionListBase, descriptionListOrientation } from "./description-list.styles.ts";

export type DescriptionListProps = ComponentProps<"dl"> & {
  /** `horizontal`: term and details side by side on a wide container. `vertical`: details under each term. Default `horizontal`. */
  orientation?: keyof typeof descriptionListOrientation;
};

/** Terms and their details. Server-component safe. */
export function DescriptionList(ownProps: DescriptionListProps): ReactElement {
  const { className, orientation = "horizontal", ...props } = getDefaults("DescriptionList", ownProps);
  return (
    <dl
      data-slot="description-list"
      data-orientation={orientation}
      className={cn(descriptionListBase, descriptionListOrientation[orientation], className)}
      {...props}
    />
  );
}

/** A term. Several details can follow one term. */
export function DescriptionTerm(ownProps: ComponentProps<"dt">): ReactElement {
  const { className, ...props } = getDefaults("DescriptionTerm", ownProps);
  return (
    <dt
      data-slot="description-term"
      className={cn("col-span-full font-medium text-muted-foreground @sm/description-list:col-span-1", className)}
      {...props}
    />
  );
}

export function DescriptionDetails(ownProps: ComponentProps<"dd">): ReactElement {
  const { className, ...props } = getDefaults("DescriptionDetails", ownProps);
  return (
    <dd
      data-slot="description-details"
      className={cn(
        "col-span-full ms-0 min-w-0 wrap-break-word @sm/description-list:col-span-1 group-data-[orientation=horizontal]/description-list:@sm/description-list:col-start-2",
        className,
      )}
      {...props}
    />
  );
}
