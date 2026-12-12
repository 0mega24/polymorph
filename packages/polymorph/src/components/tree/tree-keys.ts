import type { KeyboardEvent } from "react";

export type FolderState = { folder: boolean; open: boolean; setOpen: (open: boolean) => void; activate: () => void };

function goForward(element: HTMLLIElement, state: FolderState): boolean {
  if (!state.folder) {
    return false;
  }
  if (state.open) {
    element.querySelector<HTMLElement>(':scope > [role="group"] > [role="treeitem"]')?.focus();
  } else {
    state.setOpen(true);
  }
  return true;
}

function goBack(element: HTMLLIElement, state: FolderState): void {
  if (state.folder && state.open) {
    state.setOpen(false);
  } else {
    element.parentElement?.closest<HTMLElement>('[role="treeitem"]')?.focus();
  }
}

// True when the key was ours.
function run(key: string, element: HTMLLIElement, state: FolderState): boolean {
  const rtl = getComputedStyle(element).direction === "rtl";
  if (key === "Enter" || key === " ") {
    state.activate();
    return true;
  }
  if (key === (rtl ? "ArrowLeft" : "ArrowRight")) {
    return goForward(element, state);
  }
  if (key === (rtl ? "ArrowRight" : "ArrowLeft")) {
    goBack(element, state);
    return true;
  }
  return false;
}

/** Enter, Space, Right and Left of a treeitem (APG); Right and Left swap in RTL. Up, Down, Home, End: the roving hook. */
export function treeItemKey(event: KeyboardEvent<HTMLLIElement>, state: FolderState): void {
  // Keys bubble up from nested items; only the focused one acts.
  if (event.target !== event.currentTarget || event.ctrlKey || event.altKey || event.metaKey) {
    return;
  }
  if (run(event.key, event.currentTarget, state)) {
    event.preventDefault();
  }
}
