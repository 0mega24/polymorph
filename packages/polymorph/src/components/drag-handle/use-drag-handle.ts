import { useLayoutEffect, useRef, useState } from "react";
import type { PointerEvent, RefObject } from "react";

import { settle } from "./settle.ts";

const SHEET = '[data-slot="sheet-content"], [data-slot="dialog-content"]';
const OFFSET = "--pm-drag-y";
// A move shorter than this is a click: a finger or a mouse always wobbles a little.
const CLICK_PX = 4;
// A pause this long before release means the finger stopped, so the last speed no longer counts.
const STALE_MS = 80;

type Drag = {
  startY: number;
  at: number;
  start: number;
  height: number;
  offset: number;
  velocity: number;
  moved: boolean;
};

const findSheet = (from: HTMLElement | null): HTMLElement | null => from?.closest<HTMLElement>(SHEET) ?? null;

function place(sheet: HTMLElement, point: number): void {
  delete sheet.dataset["dragging"];
  sheet.style.setProperty(OFFSET, `${(1 - point) * 100}%`);
}

function begin(event: PointerEvent, height: number, point: number): Drag {
  const start = (1 - point) * height;
  return { startY: event.clientY, at: event.timeStamp, start, height, offset: start, velocity: 0, moved: false };
}

/** Moves the pointer sample on; returns false while the move is still small enough to be a click. */
function advance(drag: Drag, y: number, at: number): boolean {
  const dy = y - drag.startY;
  if (!drag.moved && Math.abs(dy) < CLICK_PX) {
    return false;
  }
  const offset = Math.min(drag.height, Math.max(0, drag.start + dy));
  drag.velocity = (offset - drag.offset) / drag.height / Math.max(1, at - drag.at);
  drag.offset = offset;
  drag.at = at;
  drag.moved = true;
  return true;
}

/** Where a finished drag goes: the sheet's visible part and the speed at release go to `settle`. */
function release(points: readonly number[], drag: Drag, at: number): number | "close" {
  const velocity = at - drag.at > STALE_MS ? 0 : drag.velocity;
  return settle(points, 1 - drag.offset / drag.height, velocity);
}

type Handle = {
  root: RefObject<HTMLDivElement | null>;
  closer: RefObject<HTMLButtonElement | null>;
  status: string;
  button: {
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void;
    onPointerMove: (event: PointerEvent<HTMLButtonElement>) => void;
    onPointerUp: (event: PointerEvent<HTMLButtonElement>) => void;
    onPointerCancel: () => void;
    onClick: () => void;
  };
};

/** The handle's state and pointer handlers; the sheet's one CSS variable is set here. */
export function useDragHandle(points: readonly number[], label: (point: number) => string): Handle {
  const root = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  const drag = useRef<Drag | null>(null);
  const index = useRef(0);
  const afterDrag = useRef(false);
  const [status, setStatus] = useState("");
  const [first = 1] = points;

  useLayoutEffect(() => {
    const sheet = findSheet(root.current);
    if (sheet) {
      place(sheet, first);
    }
  }, [first]);

  const go = (to: number | "close"): void => {
    const sheet = findSheet(root.current);
    if (to === "close") {
      closer.current?.click();
    } else if (sheet) {
      index.current = Math.max(0, points.indexOf(to));
      place(sheet, to);
      setStatus(label(to));
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>): void => {
    const sheet = findSheet(root.current);
    if (!sheet) {
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    afterDrag.current = false;
    drag.current = begin(event, sheet.offsetHeight, points[index.current] ?? first);
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>): void => {
    const sheet = findSheet(root.current);
    if (sheet && drag.current && advance(drag.current, event.clientY, event.timeStamp)) {
      sheet.dataset["dragging"] = "";
      sheet.style.setProperty(OFFSET, `${drag.current.offset}px`);
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLButtonElement>): void => {
    const done = drag.current;
    drag.current = null;
    if (done?.moved === true) {
      afterDrag.current = true;
      go(release(points, done, event.timeStamp));
    }
  };

  const onPointerCancel = (): void => {
    drag.current = null;
    go(points[index.current] ?? first);
  };

  const onClick = (): void => {
    if (!afterDrag.current) {
      go(points[(index.current + 1) % points.length] ?? first);
    }
    afterDrag.current = false;
  };

  return { root, closer, status, button: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClick } };
}
