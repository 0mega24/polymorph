"use client";

import { Dialog } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { useDragHandle } from "./use-drag-handle.ts";

export type DragHandleProps = Omit<ComponentProps<"div">, "children"> & {
  /** Accessible name of the handle button. */
  label: string;
  /** Visible part of the sheet's height at each rest position, smallest first. Opens at the first. */
  snapPoints?: readonly number[];
  /** Text the live region reads after a move; defaults to the percent from Intl.NumberFormat. */
  snapLabel?: (point: number) => string;
};

const DEFAULT_POINTS = [1] as const;
const percent = (point: number): string => new Intl.NumberFormat(undefined, { style: "percent" }).format(point);

/**
 * A grip at the top of a bottom `SheetContent` (or a `DialogContent` in its sheet form). Drag it, or press it, to
 * move the sheet between `snapPoints`; a slow drag far down or a fast flick down closes it. Hidden in the modal and
 * full-screen forms of a dialog.
 *
 * Not built: dragging from the sheet body or header, top/start/end sheets, a controlled snap point.
 */
export function DragHandle(ownProps: DragHandleProps): ReactElement {
  const {
    className,
    label,
    snapPoints = DEFAULT_POINTS,
    snapLabel = percent,
    ...props
  } = useDefaults("DragHandle", ownProps);
  const { root, closer, status, button } = useDragHandle(snapPoints, snapLabel);
  return (
    <div
      ref={root}
      data-slot="drag-handle"
      className={cn(
        "flex justify-center group-data-[presentation=full]/dialog:hidden group-data-[presentation=modal]/dialog:hidden",
        className,
      )}
      {...props}
    >
      <button
        type="button"
        data-slot="drag-handle-button"
        aria-label={label}
        className="flex h-6 w-16 touch-none items-center justify-center rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 pointer-coarse:h-11"
        {...button}
      >
        <span aria-hidden className="h-1.5 w-10 rounded-full bg-muted-foreground/40" />
      </button>
      <output data-slot="drag-handle-status" className="sr-only">
        {status}
      </output>
      <Dialog.Close ref={closer} hidden tabIndex={-1} />
    </div>
  );
}
