"use client";

import type { ReactElement, ReactNode } from "react";

import { ListboxContext, useListbox } from "../../hooks/use-listbox.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { ComboboxContext } from "../combobox/combobox-context.ts";
import type { ComboboxState } from "../combobox/combobox-context.ts";
import { usePopupState } from "../combobox/combobox-state.ts";
import type { PopupState } from "../combobox/combobox-state.ts";
import { Popover } from "../popover/popover.tsx";
import { Tag } from "../tag/tag.tsx";

export type MultiSelectProps = {
  /** The chosen items' values, in the order of the chips. The app keeps them. */
  value: string[];
  onValueChange: (value: string[]) => void;
  /** Posts each value through its own hidden input. */
  name?: string | undefined;
  disabled?: boolean | undefined;
  /** False when the app filters (async): read `onQueryChange` and pass only the matching items. Default true. */
  filter?: boolean | undefined;
  onQueryChange?: ((query: string) => void) | undefined;
  /** The chip text for a value; defaults to the value itself. */
  displayValue?: ((value: string) => string) | undefined;
  /** The name of a chip's remove button; defaults to `Remove <text>`. */
  removeLabel?: ((text: string) => string) | undefined;
  children?: ReactNode;
  className?: string | undefined;
};

const identity = (text: string): string => text;
const defaultRemoveLabel = (text: string): string => `Remove ${text}`;

type ChipsInput = {
  value: string[];
  displayValue: (value: string) => string;
  removeLabel: (text: string) => string;
  disabled: boolean;
};

function Chips({
  value,
  displayValue,
  removeLabel,
  disabled,
  remove,
}: ChipsInput & { remove: (value: string) => void }): ReactElement[] {
  return value.map((item) => {
    const text = displayValue(item);
    // A disabled root shows the chips without remove buttons.
    return disabled ? (
      <Tag key={item} data-slot="multi-select-chip" variant="secondary">
        {text}
      </Tag>
    ) : (
      <Tag
        key={item}
        data-slot="multi-select-chip"
        variant="secondary"
        removeLabel={removeLabel(text)}
        onRemove={() => {
          remove(item);
        }}
      >
        {text}
      </Tag>
    );
  });
}

type StateInput = ChipsInput & { onValueChange: (value: string[]) => void; popup: PopupState };

function useMultiState({
  value,
  onValueChange,
  popup,
  displayValue,
  removeLabel,
  disabled,
}: StateInput): ComboboxState {
  const remove = (item: string): void => {
    onValueChange(value.filter((current) => current !== item));
  };
  return {
    ...popup,
    display: "",
    selected: (item) => value.includes(item),
    select: (item) => {
      if (value.includes(item)) {
        remove(item);
      } else {
        onValueChange([...value, item]);
      }
      popup.clearQuery();
    },
    multiple: true,
    // Chips and the input share lines; the input takes the rest and wraps below 6rem.
    groupClassName: "flex-wrap [&>input]:min-w-24 [&>input]:basis-24",
    chips: (
      <Chips value={value} displayValue={displayValue} removeLabel={removeLabel} disabled={disabled} remove={remove} />
    ),
    removeLast:
      value.length === 0
        ? undefined
        : () => {
            remove(value.at(-1) ?? "");
          },
  };
}

/** A searchable multiple select over the Combobox parts: chips for the chosen values, a toggle on each pick. */
export function MultiSelect(ownProps: MultiSelectProps): ReactElement {
  const {
    value,
    onValueChange,
    name,
    filter = true,
    displayValue = identity,
    removeLabel = defaultRemoveLabel,
    children,
    ...rest
  } = useDefaults("MultiSelect", ownProps);
  const disabled = rest.disabled ?? false;
  const listbox = useListbox(filter);
  const popup = usePopupState(listbox, rest.onQueryChange, disabled);
  const state = useMultiState({ value, onValueChange, popup, displayValue, removeLabel, disabled });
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
        {name === undefined
          ? null
          : value.map((item) => <input key={item} type="hidden" data-slot="multi-select" name={name} value={item} />)}
      </ComboboxContext>
    </ListboxContext>
  );
}
