import { useState } from "react";
import type { FocusEventHandler, KeyboardEventHandler } from "react";

type Group = {
  tabIndex: 0 | -1;
  onFocus: FocusEventHandler<HTMLElement>;
  onKeyDown: KeyboardEventHandler<HTMLElement>;
};
type ItemProps = { "data-roving-item": ""; tabIndex: 0 | -1; onFocus: FocusEventHandler<HTMLElement> };

const items = (group: HTMLElement): HTMLElement[] => [...group.querySelectorAll<HTMLElement>("[data-roving-item]")];

/** The item a key moves to, or undefined when the key is not ours. `at` is the focused item (-1: none). */
function target(list: HTMLElement[], at: number, key: string): HTMLElement | undefined {
  switch (key) {
    case "ArrowDown": {
      return list[Math.min(list.length - 1, at + 1)];
    }
    case "ArrowUp": {
      return list[Math.max(0, at - 1)];
    }
    case "Home": {
      return list[0];
    }
    case "End": {
      return list.at(-1);
    }
    default: {
      if (key.length !== 1) {
        return undefined;
      }
      const char = key.toLowerCase();
      // Start after the focused item and wrap, so the same key cycles through the matches.
      const ordered = [...list.slice(at + 1), ...list.slice(0, at + 1)];
      return ordered.find((element) => element.textContent.trim().toLowerCase().startsWith(char));
    }
  }
}

/**
 * Roving tabindex for a vertical list (APG): one item takes Tab, arrows / Home / End / typeahead move the focus.
 * Spread `group` on the container and `item(key)` on each item; `key` is unique in the group.
 */
export function useRovingFocus(): { group: Group; item: (key: string) => ItemProps } {
  const [current, setCurrent] = useState<string | null>(null);
  // shortcut: if the current item unmounts without the user focusing another (an app collapses a folder), no item
  // takes Tab until the next click; upgrade when an app hits it.
  const group: Group = {
    tabIndex: current === null ? 0 : -1,
    onFocus: (event) => {
      if (event.target === event.currentTarget) {
        const list = items(event.currentTarget);
        (list.find((element) => element.getAttribute("aria-selected") === "true") ?? list[0])?.focus();
      }
    },
    onKeyDown: (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
      }
      const list = items(event.currentTarget);
      const at = document.activeElement instanceof HTMLElement ? list.indexOf(document.activeElement) : -1;
      const next = target(list, at, event.key);
      if (next) {
        event.preventDefault();
        next.focus();
      }
    },
  };
  const item = (key: string): ItemProps => ({
    "data-roving-item": "",
    tabIndex: key === current ? 0 : -1,
    // Nested items (tree) bubble focus to their parent item; only the focused one becomes current.
    onFocus: (event) => {
      if (event.target === event.currentTarget) {
        setCurrent(key);
      }
    },
  });
  return { group, item };
}
