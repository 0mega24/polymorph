"use client";
// Floor menu: the popover attribute opens, closes and light-dismisses it with no JS. The handlers only move focus:
// to the first item on open, and with the arrow keys.
import { useId } from "react";
import type { KeyboardEvent, ReactElement, SyntheticEvent } from "react";

const ITEMS = ["Profile", "Billing", "Settings", "Log out"] as const;

function items(menu: HTMLElement): HTMLElement[] {
  return [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]')];
}

function focusFirst(event: SyntheticEvent<HTMLElement>): void {
  if (event.currentTarget.matches(":popover-open")) {
    items(event.currentTarget)[0]?.focus();
  }
}

function move(event: KeyboardEvent<HTMLElement>): void {
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (step === undefined) {
    return;
  }
  event.preventDefault();
  const all = items(event.currentTarget);
  const at = document.activeElement instanceof HTMLElement ? all.indexOf(document.activeElement) : -1;
  all[(at + step + all.length) % all.length]?.focus();
}

export function FloorMenu(): ReactElement {
  const id = useId();
  return (
    <>
      <button type="button" className="pf-button" popoverTarget={id} aria-haspopup="menu">
        Options
      </button>
      <div id={id} popover="auto" role="menu" tabIndex={-1} className="pf-menu" onToggle={focusFirst} onKeyDown={move}>
        {ITEMS.map((label) => (
          <button key={label} type="button" role="menuitem" tabIndex={-1}>
            {label}
          </button>
        ))}
      </div>
    </>
  );
}
