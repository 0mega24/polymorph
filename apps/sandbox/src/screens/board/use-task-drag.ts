import { useRef, useState } from "react";
import type { PointerEvent } from "react";

import { isStatus } from "../../tasks.ts";
import type { Drop } from "./drops.ts";

type Drag = { readonly id: string; readonly drop?: Drop | undefined };

const taskId = (element: Element | null | undefined): string | undefined =>
  element instanceof HTMLElement ? element.dataset["task"] : undefined;

/** The drop place under the pointer, looking through the dragged card. */
function dropAt(x: number, y: number, dragged: string): Drop | undefined {
  const below = document
    .elementsFromPoint(x, y)
    .find((element) => element.closest("[data-column]") !== null && taskId(element.closest("[data-task]")) !== dragged);
  const status = below?.closest<HTMLElement>("[data-column]")?.dataset["column"];
  if (!isStatus(status)) {
    return undefined;
  }
  const card = below?.closest("[data-task]");
  if (!card) {
    return { status };
  }
  const { top, height } = card.getBoundingClientRect();
  return { status, before: taskId(y < top + height / 2 ? card : card.nextElementSibling) };
}

const EDGE = 120;

/** Scrolls while the pointer moves near the top or bottom of the screen. shortcut: a still pointer does not scroll. */
function scrollAtEdge(y: number): void {
  if (y < EDGE) {
    globalThis.scrollBy(0, -EDGE / 8);
  } else if (y > globalThis.innerHeight - EDGE) {
    globalThis.scrollBy(0, EDGE / 8);
  }
}

type DragHandlers = {
  readonly onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerUp: () => void;
  readonly onLostPointerCapture: () => void;
};

/** Drags a task card by its handle, with a mouse, a pen or a finger. Give the handle `touch-none`. */
export function useTaskDrag(onDrop: (id: string, drop: Drop) => void): {
  readonly drag: Drag | undefined;
  readonly handlers: (id: string) => DragHandlers;
} {
  const [drag, setDrag] = useState<Drag>();
  // The drop place is here too: after a fast move the finger lifts before React has rendered the last state.
  const start = useRef<{ x: number; y: number; card: HTMLElement; drop?: Drop | undefined }>(undefined);
  const handlers = (id: string): DragHandlers => ({
    onPointerDown: (event) => {
      const card = event.currentTarget.closest<HTMLElement>("[data-task]");
      if (event.button !== 0 || !card) {
        return;
      }
      event.currentTarget.setPointerCapture(event.pointerId);
      start.current = { x: event.pageX, y: event.pageY, card };
      setDrag({ id });
    },
    onPointerMove: (event) => {
      if (!start.current) {
        return;
      }
      scrollAtEdge(event.clientY);
      const { x, y, card } = start.current;
      card.style.translate = `${event.clientX + globalThis.scrollX - x}px ${event.clientY + globalThis.scrollY - y}px`;
      const drop = dropAt(event.clientX, event.clientY, id);
      start.current.drop = drop;
      setDrag((last) =>
        last?.drop?.status === drop?.status && last?.drop?.before === drop?.before ? last : { id, drop },
      );
    },
    onPointerUp: () => {
      if (start.current?.drop) {
        onDrop(id, start.current.drop);
      }
    },
    // Also after a cancelled drag: the card goes back.
    onLostPointerCapture: () => {
      if (start.current) {
        start.current.card.style.translate = "";
      }
      start.current = undefined;
      setDrag(undefined);
    },
  });
  return { drag, handlers };
}
