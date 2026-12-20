"use client";

import { useEffect } from "react";
import type { ReactElement, ReactNode } from "react";

import { ListboxContext, useListbox } from "../../hooks/use-listbox.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { DialogTitle } from "../dialog/dialog-parts.tsx";
import { Dialog, DialogContent } from "../dialog/dialog.tsx";
import { matchesShortcut } from "./command-shortcut.ts";

export type CommandProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The accessible name of the dialog. */
  label: string;
  /** A key combination that toggles it while this part is mounted, e.g. `"mod+k"` (Ctrl or Meta). */
  shortcut?: string | undefined;
  /** Opens it when a printable key is typed outside a field; the key becomes the query. */
  typeToOpen?: boolean | undefined;
  /** False when the app filters (async): read `onQueryChange` and pass only the matching items. Default true. */
  filter?: boolean | undefined;
  onQueryChange?: ((query: string) => void) | undefined;
  /** Where the dialog is portalled; defaults to `document.body`. */
  container?: HTMLElement | null | undefined;
  children?: ReactNode;
};

// Fields and overlays own their keys.
const OWNED = 'input, textarea, select, [role="dialog"], [role="menu"], [role="listbox"], [role="grid"]';

function isTypedKey(event: KeyboardEvent): boolean {
  const { key, target } = event;
  if (key.length !== 1 || key === " " || event.ctrlKey || event.metaKey || event.altKey) {
    return false;
  }
  if (event.isComposing || event.defaultPrevented) {
    return false;
  }
  return !(target instanceof HTMLElement && (target.isContentEditable || target.closest(OWNED) !== null));
}

/**
 * A command palette: a dialog with a search field over a list of items. It never closes by itself after a select:
 * close it in `onSelect`, or let the link navigate.
 */
export function Command(ownProps: CommandProps): ReactElement {
  const {
    open,
    onOpenChange,
    label,
    shortcut,
    typeToOpen = false,
    filter = true,
    container,
    children,
    ...rest
  } = useDefaults<CommandProps & { className?: string }>("Command", ownProps);
  const listbox = useListbox(filter, rest.onQueryChange);
  const { setQuery } = listbox;
  useEffect(() => {
    const toggle = (event: KeyboardEvent): void => {
      if (shortcut !== undefined && matchesShortcut(event, shortcut)) {
        event.preventDefault();
        onOpenChange(!open);
      } else if (typeToOpen && !open && isTypedKey(event)) {
        event.preventDefault();
        // Batched with the open state, so the clear-when-closed effect never sees open false with this query.
        setQuery(event.key);
        onOpenChange(true);
      }
    };
    document.addEventListener("keydown", toggle);
    return () => {
      document.removeEventListener("keydown", toggle);
    };
  }, [shortcut, typeToOpen, open, onOpenChange, setQuery]);
  // The app can close it by state, so the query clears here and not in `onOpenChange`.
  useEffect(() => {
    if (!open && listbox.query !== "") {
      listbox.setQuery("");
    }
  });
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="command"
        showCloseButton={false}
        container={container ?? null}
        aria-describedby={undefined}
        className="gap-0 p-2 sm:p-2"
      >
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <ListboxContext value={listbox}>{children}</ListboxContext>
      </DialogContent>
    </Dialog>
  );
}
