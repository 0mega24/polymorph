"use client";

import { AspectRatio as AspectRatioPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { useDefaults } from "../../provider/defaults.ts";

export type AspectRatioProps = ComponentProps<typeof AspectRatioPrimitive.Root>;

/** Keeps its content at `ratio` (width / height, e.g. `16 / 9`). */
export function AspectRatio(ownProps: AspectRatioProps): ReactElement {
  const props = useDefaults("AspectRatio", ownProps);
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />;
}
