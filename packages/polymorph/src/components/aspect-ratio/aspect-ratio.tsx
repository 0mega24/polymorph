import { useMemo } from "react";
import type { ComponentProps, ReactElement } from "react";

import { getDefaults } from "../../provider/component-defaults.ts";

export type AspectRatioProps = ComponentProps<"div"> & {
  /** Width / height, e.g. `16 / 9`. Default 1. */
  ratio?: number;
};

/** Keeps its content at `ratio` with CSS `aspect-ratio`; the content fills the box. */
export function AspectRatio(ownProps: AspectRatioProps): ReactElement {
  const { ratio = 1, style, ...props } = getDefaults("AspectRatio", ownProps);
  const boxStyle = useMemo(() => ({ position: "relative", width: "100%", aspectRatio: ratio }) as const, [ratio]);
  // Absolute, so content taller than the ratio cannot stretch the box.
  const fillStyle = useMemo(() => ({ ...style, position: "absolute", inset: 0 }) as const, [style]);
  return (
    <div style={boxStyle}>
      <div data-slot="aspect-ratio" style={fillStyle} {...props} />
    </div>
  );
}
