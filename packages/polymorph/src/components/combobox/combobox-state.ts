import { useRef, useState } from "react";

import type { Listbox } from "../../hooks/use-listbox.ts";
import type { ComboboxState } from "./combobox-context.ts";

/** The part of the state that Combobox and MultiSelect share: the popup and the query. */
export type PopupState = Pick<
  ComboboxState,
  "open" | "show" | "close" | "type" | "editing" | "disabled" | "anchorRef" | "clearQuery"
>;

/** Open and typing state over the listbox engine's query. */
export function usePopupState(
  listbox: Listbox,
  onQueryChange: ((query: string) => void) | undefined,
  disabled: boolean,
): PopupState {
  const anchorRef = useRef<HTMLFieldSetElement>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const clearQuery = (): void => {
    if (listbox.query !== "") {
      listbox.setQuery("");
      onQueryChange?.("");
    }
  };
  const close = (): void => {
    setOpen(false);
    setEditing(false);
    clearQuery();
  };
  const type = (text: string): void => {
    listbox.setQuery(text);
    onQueryChange?.(text);
    setEditing(true);
    setOpen(true);
  };
  const show = (): void => {
    setOpen(true);
  };
  return { open, show, close, type, editing, disabled, anchorRef, clearQuery };
}

type Input = {
  value: string;
  onValueChange: (value: string) => void;
  onQueryChange: ((query: string) => void) | undefined;
  display: string;
  disabled: boolean;
};

/** State of a single-select Combobox: the shared popup plus one chosen value. */
export function useComboboxState(listbox: Listbox, input: Input): ComboboxState {
  const { value, onValueChange, onQueryChange, display, disabled } = input;
  const popup = usePopupState(listbox, onQueryChange, disabled);
  const select = (next: string): void => {
    onValueChange(next);
    popup.close();
  };
  return {
    ...popup,
    display,
    selected: (item) => item === value,
    select,
    multiple: false,
    groupClassName: undefined,
    chips: null,
    removeLast: undefined,
  };
}
