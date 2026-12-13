import { createContext, useContext } from "react";
import type { ReactNode, RefObject } from "react";

/** What the parts ask the root. A multiple root can supply `selected` and `select` too. */
export type ComboboxState = {
  /** Text of the input when the user is not typing. */
  display: string;
  selected: (value: string) => boolean;
  select: (value: string) => void;
  open: boolean;
  show: () => void;
  /** Closes the popup and clears the query. */
  close: () => void;
  /** Clears the query and keeps the popup as it is. */
  clearQuery: () => void;
  /** The user typed: sets the query and opens. */
  type: (text: string) => void;
  /** True while the input shows the query instead of `display`. */
  editing: boolean;
  disabled: boolean;
  /** True for a MultiSelect: the list is `aria-multiselectable`. */
  multiple: boolean;
  /** Classes for the input group; the MultiSelect sets the wrapping here, so a Combobox does not carry them. */
  groupClassName: string | undefined;
  /** Shown before the input inside the group; `null` for a single Combobox. */
  chips: ReactNode;
  /** Backspace in an empty query calls it; `undefined` for a single Combobox. */
  removeLast: (() => void) | undefined;
  /** The input group: a click inside it must not close the popup. */
  anchorRef: RefObject<HTMLFieldSetElement | null>;
};

export const ComboboxContext = createContext<ComboboxState | undefined>(undefined);

export function useComboboxContext(): ComboboxState {
  const state = useContext(ComboboxContext);
  if (!state) {
    throw new Error("Combobox parts must be used inside a Combobox.");
  }
  return state;
}
