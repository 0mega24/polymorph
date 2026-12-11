"use client";

import { useLayoutEffect, useRef } from "react";
import type { ComponentProps, KeyboardEvent, ReactElement, RefObject } from "react";

import { chevronDownGlyph } from "../../icons/builtin/chevron-down.tsx";
import { chevronUpGlyph } from "../../icons/builtin/chevron-up.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Button } from "../button/button.tsx";
import { Item, ItemActions } from "../item/item.tsx";

export type OrderedListProps = ComponentProps<"ol"> & {
  /** Said by screen readers after a move, e.g. "Deploy is now step 2 of 3". The app writes it. */
  message: string;
};

/** A list the user puts in order. Pass `aria-label`. The app keeps the order; the rows only report moves. */
export function OrderedList(ownProps: OrderedListProps): ReactElement {
  const { className, message, ...props } = useDefaults("OrderedList", ownProps);
  return (
    <div data-slot="ordered-list">
      <ol className={cn("flex flex-col gap-2", className)} {...props} />
      <output className="sr-only">{message}</output>
    </div>
  );
}

export type OrderedListItemProps = ComponentProps<"li"> & {
  /** Moves the row one place up; leave it out on the first row. */
  onMoveUp?: (() => void) | undefined;
  /** Moves the row one place down; leave it out on the last row. */
  onMoveDown?: (() => void) | undefined;
  /** Names of the two buttons, e.g. "Move Deploy up". */
  labels: { up: string; down: string };
};

type MoveButtonProps = {
  ref: RefObject<HTMLButtonElement | null>;
  label: string;
  disabled: boolean;
  onMove: () => void;
  children: ReactElement;
};

function MoveButton({ ref, label, disabled, onMove, children }: MoveButtonProps): ReactElement {
  return (
    <Button ref={ref} variant="ghost" size="sm" aria-label={label} disabled={disabled} onClick={onMove}>
      {children}
    </Button>
  );
}

/**
 * One row with a move-up and a move-down button. Alt+ArrowUp and Alt+ArrowDown on either button move it too.
 * After a move, focus stays on the row's button, or goes to the other button when the row reached an end.
 */
export function OrderedListItem(ownProps: OrderedListItemProps): ReactElement {
  const { className, children, onMoveUp, onMoveDown, labels, ...props } = useDefaults("OrderedListItem", ownProps);
  const up = useRef<HTMLButtonElement>(null);
  const down = useRef<HTMLButtonElement>(null);
  const moved = useRef<"up" | "down" | undefined>(undefined);
  // Runs after each render: the row may have moved in the DOM (which drops focus) or a button may be off now.
  useLayoutEffect(() => {
    if (moved.current === undefined) {
      return;
    }
    const [own, other] = moved.current === "up" ? [up, down] : [down, up];
    (own.current?.disabled === true ? other : own).current?.focus();
    moved.current = undefined;
  });
  const move = (direction: "up" | "down"): void => {
    const handler = direction === "up" ? onMoveUp : onMoveDown;
    if (handler) {
      moved.current = direction;
      handler();
    }
  };
  const keyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    if (event.altKey && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      move(event.key === "ArrowUp" ? "up" : "down");
    }
  };
  return (
    <Item asChild variant="outline">
      <li data-slot="ordered-list-item" className={className} {...props}>
        {children}
        {/* Key presses bubble up from the two buttons; the div itself takes no focus. */}
        <ItemActions onKeyDown={keyDown}>
          <MoveButton
            ref={up}
            label={labels.up}
            disabled={!onMoveUp}
            onMove={() => {
              move("up");
            }}
          >
            <ContextGlyph name="chevron-up">{chevronUpGlyph}</ContextGlyph>
          </MoveButton>
          <MoveButton
            ref={down}
            label={labels.down}
            disabled={!onMoveDown}
            onMove={() => {
              move("down");
            }}
          >
            <ContextGlyph name="chevron-down">{chevronDownGlyph}</ContextGlyph>
          </MoveButton>
        </ItemActions>
      </li>
    </Item>
  );
}
