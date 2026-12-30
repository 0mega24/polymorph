import { useRef, useState } from "react";
import type { PointerEvent } from "react";

import { isStatus } from "../../tasks.ts";
import type { Drop } from "./drops.ts";

type Drag = { readonly id: string; readonly drop?: Drop | undefined };

const taskId = (element: Element | null | undefined): string | undefined =>
  element instanceof HTMLElement ? element.dataset["task"] : undefined;

/** The drop place under the pointer. The dragged card is under it too, so look at every element there. */
function dropAt(x: number, y: number, dragged: string): Drop | undefined {
  const below = document.elementsFromPoint(x, y);
  const status = below
    .map((element) => element.closest<HTMLElement>("[data-column]")?.dataset["column"])
    .find((value) => isStatus(value));
  if (status === undefined) {
    return undefined;
  }
  const card = below
    .map((element) => element.closest("[data-task]"))
    .find((element) => element !== null && taskId(element) !== dragged);
  if (!card) {
    return { status };
  }
  // On a small screen the next cards come into view as the pointer reaches them.
  card.scrollIntoView({ block: "nearest" });
  const { top, height } = card.getBoundingClientRect();
  return { status, before: taskId(y < top + height / 2 ? card : card.nextElementSibling) };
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
  const start = useRef<{ x: number; y: number; card: HTMLElement }>(undefined);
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
      const { x, y, card } = start.current;
      card.style.translate = `${event.pageX - x}px ${event.pageY - y}px`;
      const drop = dropAt(event.clientX, event.clientY, id);
      setDrag((last) =>
        last?.drop?.status === drop?.status && last?.drop?.before === drop?.before ? last : { id, drop },
      );
    },
    onPointerUp: () => {
      if (drag?.drop) {
        onDrop(id, drag.drop);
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
