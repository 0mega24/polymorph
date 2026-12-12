import { useRef } from "react";
import type { KeyboardEvent } from "react";

import { PANES } from "./data.ts";

const ROW_KEYS = new Map<string, 1 | -1>([
  ["j", 1],
  ["k", -1],
]);

const MODIFIERS = new Set(["Control", "Shift", "Alt", "Meta"]);

/** Focus the row of a pane that takes Tab (roving), else its first row, or the pane itself when it has no rows. */
export function focusPane(index: number): void {
  const pane = document.querySelector<HTMLElement>(`#pane-${index + 1}`);
  const row =
    pane?.querySelector<HTMLElement>('[data-roving-item][tabindex="0"]') ??
    pane?.querySelector<HTMLElement>("[data-roving-item]");
  (row ?? pane)?.focus();
}

/** j/k (the hook does the arrows; without Ctrl, Alt or Meta) move the focus between the rows of the active pane. */
function moveRow(event: KeyboardEvent): void {
  const step = ROW_KEYS.get(event.key);
  // defaultPrevented: the roving hook already moved (typeahead on a row that starts with j or k).
  if (step === undefined || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  event.preventDefault();
  const rows = [...document.querySelectorAll<HTMLElement>('[data-slot="pane"][data-active="true"] [data-roving-item]')];
  const at = document.activeElement instanceof HTMLElement ? rows.indexOf(document.activeElement) : -1;
  rows[Math.min(rows.length - 1, Math.max(0, at + step))]?.focus();
}

/** One key handler: Ctrl-b then 1-4 picks a pane; j/k move between the rows of the active pane. */
export function useTerminalKeys(select: (index: number) => void): (event: KeyboardEvent) => void {
  const prefix = useRef(false);
  return (event) => {
    // A modifier alone (Shift for digits on some layouts) must not clear the prefix.
    if (MODIFIERS.has(event.key)) {
      return;
    }
    const wasPrefix = prefix.current;
    prefix.current = false;
    if (event.ctrlKey && event.key === "b") {
      prefix.current = true;
      event.preventDefault();
      return;
    }
    const pane = Number(event.key) - 1;
    if (wasPrefix && pane >= 0 && pane < PANES.length) {
      event.preventDefault();
      select(pane);
      return;
    }
    moveRow(event);
  };
}
