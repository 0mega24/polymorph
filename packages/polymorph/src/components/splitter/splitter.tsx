"use client";

import { useId, useMemo, useRef, useState } from "react";
import type { ComponentProps, CSSProperties, KeyboardEvent, PointerEvent, ReactElement, ReactNode } from "react";

import { gripVerticalGlyph } from "../../icons/builtin/grip-vertical.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export type SplitterProps = Omit<ComponentProps<"div">, "children"> & {
  /** Exactly two panes: the start pane, then the end pane. Under the `@md` container width they stack. */
  children: [ReactNode, ReactNode];
  /** Name of the handle, e.g. "Resize folders". */
  label: string;
  /** Names of the start and end pane, e.g. ["Folders", "Files"]: each pane is a focusable region that scrolls. */
  paneLabels: [string, string];
  /** Start pane width in percent. Default 50. */
  defaultSize?: number | undefined;
  /** Smallest start pane width in percent. Default 10. */
  min?: number | undefined;
  /** Largest start pane width in percent. Default 90. */
  max?: number | undefined;
  /** Called with each new size. The app stores it. */
  onSizeChange?: ((size: number) => void) | undefined;
};

const STEP = 5;

const isRtl = (element: Element): boolean => getComputedStyle(element).direction === "rtl";

type Sizing = {
  size: number;
  keyDown: (event: KeyboardEvent<HTMLElement>) => void;
  pointerMove: (event: PointerEvent<HTMLElement>) => void;
};

// The ref holds the latest size so that two key presses in one frame still step from the first result.
function useSizing({
  defaultSize = 50,
  min,
  max,
  onSizeChange,
}: Pick<SplitterProps, "defaultSize" | "onSizeChange"> & { min: number; max: number }): Sizing {
  const [size, setSize] = useState(defaultSize);
  const sizeRef = useRef(size);
  const update = (next: number): void => {
    const clamped = Math.min(max, Math.max(min, Math.round(next)));
    if (clamped !== sizeRef.current) {
      sizeRef.current = clamped;
      setSize(clamped);
      onSizeChange?.(clamped);
    }
  };
  const keyDown = (event: KeyboardEvent<HTMLElement>): void => {
    const sign = isRtl(event.currentTarget) ? -1 : 1;
    const targets: Record<string, number> = {
      ArrowRight: sizeRef.current + sign * STEP,
      ArrowLeft: sizeRef.current - sign * STEP,
      Home: min,
      End: max,
    };
    const target = targets[event.key];
    if (target !== undefined) {
      event.preventDefault();
      update(target);
    }
  };
  const pointerMove = (event: PointerEvent<HTMLElement>): void => {
    const grid = event.currentTarget.parentElement;
    if (!grid || !event.currentTarget.hasPointerCapture(event.pointerId)) {
      return;
    }
    const { left, right, width } = grid.getBoundingClientRect();
    update(((isRtl(grid) ? right - event.clientX : event.clientX - left) / width) * 100);
  };
  return { size, keyDown, pointerMove };
}

type SplitterPaneProps = { id?: string; label: string; children: ReactNode };

// A named section is a region landmark; it takes focus so keyboard users can scroll it (as Table does).
function SplitterPane({ id, label, children }: SplitterPaneProps): ReactElement {
  return (
    <section
      id={id}
      data-slot="splitter-pane"
      aria-label={label}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scrolling region must be keyboard-scrollable (WCAG 2.1.1)
      tabIndex={0}
      className="min-h-0 min-w-0 overflow-auto"
    >
      {children}
    </section>
  );
}

/** Two panes with a draggable divider (APG window splitter). Set the height with `className`. */
export function Splitter(ownProps: SplitterProps): ReactElement {
  const {
    className,
    children,
    label,
    paneLabels,
    defaultSize,
    min = 10,
    max = 90,
    onSizeChange,
    ...props
  } = useDefaults("Splitter", ownProps);
  const startId = useId();
  const { size, keyDown, pointerMove } = useSizing({ defaultSize, min, max, onSizeChange });
  const gridStyle = useMemo<CSSProperties & Record<`--${string}`, string>>(() => ({ "--split": `${size}%` }), [size]);
  return (
    <div data-slot="splitter" className={cn("@container", className)} {...props}>
      <div
        className={cn(
          // Stacked, each pane takes half the height and scrolls; the hidden handle takes no row.
          "grid h-full grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)]",
          "@md:grid-cols-[var(--split)_auto_minmax(0,1fr)] @md:grid-rows-[minmax(0,1fr)]",
        )}
        style={gridStyle}
      >
        <SplitterPane id={startId} label={paneLabels[0]}>
          {children[0]}
        </SplitterPane>
        <div
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an <hr> cannot take focus or hold the grip
          role="separator"
          data-slot="splitter-handle"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the APG window splitter separator is focusable
          tabIndex={0}
          aria-orientation="vertical"
          aria-valuenow={size}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-controls={startId}
          aria-label={label}
          className="relative hidden w-6 cursor-col-resize touch-none items-center justify-center outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 @md:flex pointer-coarse:w-11"
          onKeyDown={keyDown}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={pointerMove}
        >
          <span aria-hidden className="absolute inset-y-0 start-1/2 w-px bg-border" />
          <ContextGlyph name="grip-vertical">{gripVerticalGlyph}</ContextGlyph>
        </div>
        <SplitterPane label={paneLabels[1]}>{children[1]}</SplitterPane>
      </div>
    </div>
  );
}
