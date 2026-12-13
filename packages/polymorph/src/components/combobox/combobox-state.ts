import { useRef, useState } from "react";

import type { Listbox } from "../../hooks/use-listbox.ts";
import type { ComboboxState } from "./combobox-context.ts";

type Input = {
  value: string;
  onValueChange: (value: string) => void;
  onQueryChange: ((query: string) => void) | undefined;
  display: string;
  disabled: boolean;
};

/** Open and typing state of a single-select Combobox, over the listbox engine's query. */
export function useComboboxState(listbox: Listbox, input: Input): ComboboxState {
  const { value, onValueChange, onQueryChange, display, disabled } = input;
  const anchorRef = useRef<HTMLFieldSetElement>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const close = (): void => {
    setOpen(false);
    setEditing(false);
    if (listbox.query !== "") {
      listbox.setQuery("");
      onQueryChange?.("");
    }
  };
  const type = (text: string): void => {
    listbox.setQuery(text);
    onQueryChange?.(text);
    setEditing(true);
    setOpen(true);
  };
  const select = (next: string): void => {
    onValueChange(next);
    close();
  };
  const show = (): void => {
    setOpen(true);
  };
  return { display, selected: (item) => item === value, select, open, show, close, type, editing, disabled, anchorRef };
}
