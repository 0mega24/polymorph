"use client";

import { useId, useState } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type FileDropProps = Omit<ComponentProps<"input">, "type" | "onChange"> & {
  /** Text of the zone. It is the accessible name of the file input. */
  label: ReactNode;
  /** Help text under the label (accepted types, size limit). It describes the input. */
  hint?: ReactNode;
  /** Called with the chosen files after each change. */
  onFilesChange?: (files: File[]) => void;
};

/** A zone where the user drops or picks files. The native file input covers it, so it works without JS. */
export function FileDrop(ownProps: FileDropProps): ReactElement {
  const { className, label, hint, onFilesChange, ...props } = useDefaults("FileDrop", ownProps);
  const labelId = useId();
  const hintId = useId();
  const [dragging, setDragging] = useState(false);
  const [names, setNames] = useState<string[]>([]);

  const drag = (on: boolean) => (): void => {
    setDragging(on);
  };

  return (
    <>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the label is only a drop target; the input inside is the control */}
      <label
        data-slot="file-drop"
        data-dragging={dragging ? "" : undefined}
        // No preventDefault on drop: the browser must put the dropped files into the input.
        onDragEnter={drag(true)}
        onDragOver={drag(true)}
        onDragLeave={drag(false)}
        onDrop={drag(false)}
        className={cn(
          "relative flex min-h-32 w-full flex-col items-center justify-center gap-1 rounded-control border border-dashed border-input px-4 py-6 text-center text-base transition-[color,box-shadow,background-color] pointer-fine:text-sm",
          "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50 data-dragging:border-ring data-dragging:bg-accent",
          "has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:border-destructive",
          className,
        )}
      >
        <span id={labelId} className="font-medium wrap-anywhere">
          {label}
        </span>
        {hint === undefined ? null : (
          <span id={hintId} className="text-sm wrap-anywhere text-muted-foreground">
            {hint}
          </span>
        )}
        <input
          {...props}
          type="file"
          // The label also wraps the hint, so name the input by the label text alone.
          aria-labelledby={labelId}
          aria-describedby={hint === undefined ? props["aria-describedby"] : hintId}
          className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          onChange={(event) => {
            const files = [...(event.currentTarget.files ?? [])];
            setNames(files.map((file) => file.name));
            onFilesChange?.(files);
          }}
        />
      </label>
      {names.length === 0 ? null : (
        <ul data-slot="file-drop-list" className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
          {names.map((name) => (
            <li key={name} className="truncate">
              {name}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
