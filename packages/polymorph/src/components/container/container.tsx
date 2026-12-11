import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";

/** The page's content column: the preset's wrap width (`--pm-wrap-width`, 75rem by default) and a fluid side gutter. */
export function Container({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="container"
      className={cn("mx-auto w-full max-w-(--pm-wrap-width,75rem) px-[clamp(1.125rem,5cqi,3.5rem)]", className)}
      {...props}
    />
  );
}
