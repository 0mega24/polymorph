"use client";

import type { ComponentProps, ReactElement } from "react";

import { loaderGlyph } from "../../icons/builtin/loader.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type SpinnerProps = ComponentProps<"output"> & {
  /** What is loading, read out by screen readers. Defaults to "Loading"; pass a translated string. */
  label?: string;
};

/** An animated loading indicator, announced as a status (`<output>`). Size it with classes (e.g. `size-6`). */
export function Spinner(ownProps: SpinnerProps): ReactElement {
  const { className, label = "Loading", ...props } = getDefaults("Spinner", ownProps);
  return (
    <output data-slot="spinner" aria-label={label} className={cn("inline-flex size-4 shrink-0", className)} {...props}>
      <Glyph name="loader" className="size-full animate-spin motion-reduce:animate-none">
        {loaderGlyph}
      </Glyph>
    </output>
  );
}
