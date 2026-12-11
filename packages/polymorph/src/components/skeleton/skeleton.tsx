import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type SkeletonProps = ComponentProps<"div">;

/** A pulsing placeholder for content that is still loading. Size it with classes (e.g. `h-4 w-48`). */
export function Skeleton(ownProps: SkeletonProps): ReactElement {
  const { className, ...props } = getDefaults("Skeleton", ownProps);
  return <div data-slot="skeleton" className={cn("animate-pulse rounded-md bg-accent", className)} {...props} />;
}
