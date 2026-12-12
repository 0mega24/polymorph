import { createContext, useContext } from "react";
import type { RefObject } from "react";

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
  /** The user typed: sets the query and opens. */
  type: (text: string) => void;
  /** True while the input shows the query instead of `display`. */
  editing: boolean;
  disabled: boolean;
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
