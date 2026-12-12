"use client";

import type { ReactElement, ReactNode } from "react";

import { ListboxContext, useListbox } from "../../hooks/use-listbox.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Popover } from "../popover/popover.tsx";
import { ComboboxContext } from "./combobox-context.ts";
import { useComboboxState } from "./combobox-state.ts";

export type ComboboxProps = {
  /** The chosen item's value; `""` when none. The app keeps it. */
  value: string;
  onValueChange: (value: string) => void;
  /** Posts the value through one hidden input. */
  name?: string | undefined;
  disabled?: boolean | undefined;
  /** False when the app filters (async): read `onQueryChange` and pass only the matching items. Default true. */
  filter?: boolean | undefined;
  onQueryChange?: ((query: string) => void) | undefined;
  /** The input text for the chosen value; defaults to the value itself. */
  displayValue?: ((value: string) => string) | undefined;
  children?: ReactNode;
  className?: string | undefined;
};

const identity = (text: string): string => text;

/** A searchable select: type to filter, arrow keys and Enter to choose. Pass `aria-label` or an `id` to its input. */
export function Combobox(ownProps: ComboboxProps): ReactElement {
  const { value, name, filter = true, displayValue = identity, children, ...rest } = useDefaults("Combobox", ownProps);
  const listbox = useListbox(filter);
  const state = useComboboxState(listbox, {
    value,
    onValueChange: rest.onValueChange,
    onQueryChange: rest.onQueryChange,
    display: displayValue(value),
    disabled: rest.disabled ?? false,
  });
  return (
    <ListboxContext value={listbox}>
      <ComboboxContext value={state}>
        <Popover
          open={state.open}
          onOpenChange={(next) => {
            if (!next) {
              state.close();
            }
          }}
        >
          {children}
        </Popover>
        {name === undefined ? null : <input type="hidden" data-slot="combobox" name={name} value={value} />}
      </ComboboxContext>
    </ListboxContext>
  );
}
