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
  /** False when the app filters (async): read `onQueryChange` and pass only the matching items. Default true. */
  filter?: boolean | undefined;
  onQueryChange?: ((query: string) => void) | undefined;
  /** Where the dialog is portalled; defaults to `document.body`. */
  container?: HTMLElement | null | undefined;
  children?: ReactNode;
};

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
    filter = true,
    container,
    children,
    ...rest
  } = useDefaults<CommandProps & { className?: string }>("Command", ownProps);
  const listbox = useListbox(filter, rest.onQueryChange);
  useEffect(() => {
    const toggle = (event: KeyboardEvent): void => {
      if (shortcut !== undefined && matchesShortcut(event, shortcut)) {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", toggle);
    return () => {
      document.removeEventListener("keydown", toggle);
    };
  }, [shortcut, open, onOpenChange]);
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
