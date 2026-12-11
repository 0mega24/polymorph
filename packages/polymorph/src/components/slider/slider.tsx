"use client";

import { Slider as SliderPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type SliderProps = ComponentProps<typeof SliderPrimitive.Root>;

const THUMB = [
  "hit-area block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm ring-ring/50 transition-[color,box-shadow] pointer-coarse:size-6",
  "hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50",
];

/**
 * One thumb per value. `aria-label` / `aria-labelledby` name each thumb (the element screen readers focus);
 * without them a two-thumb range reads "Minimum" and "Maximum".
 * On touch the thumb grows to 24px and the track's tap area to 44px.
 */
export function Slider(ownProps: SliderProps): ReactElement {
  const {
    className,
    min = 0,
    max = 100,
    "aria-label": label,
    "aria-labelledby": labelledBy,
    ...props
  } = useDefaults("Slider", ownProps);
  // Only pass names that are set: an explicit undefined would replace Radix's "Minimum"/"Maximum" range labels.
  const naming = Object.fromEntries(
    Object.entries({ "aria-label": label, "aria-labelledby": labelledBy }).filter(([, value]) => value !== undefined),
  );
  const thumbs = (props.value ?? props.defaultValue ?? [min]).map((_, index) => `thumb-${index}`);
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50",
        "data-[orientation=horizontal]:min-h-6 pointer-coarse:data-[orientation=horizontal]:min-h-11",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:min-w-6 data-[orientation=vertical]:flex-col pointer-coarse:data-[orientation=vertical]:min-w-11",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "relative grow overflow-hidden rounded-full bg-muted",
          "data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full pointer-coarse:data-[orientation=horizontal]:h-2",
          "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5 pointer-coarse:data-[orientation=vertical]:w-2",
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {thumbs.map((id) => (
        <SliderPrimitive.Thumb key={id} data-slot="slider-thumb" {...naming} className={cn(THUMB)} />
      ))}
    </SliderPrimitive.Root>
  );
}
