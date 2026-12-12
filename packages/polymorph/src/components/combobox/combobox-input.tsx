"use client";

import type { ComponentProps, KeyboardEvent, ReactElement } from "react";

import { useListboxContext } from "../../hooks/use-listbox.ts";
import { chevronDownGlyph } from "../../icons/builtin/chevron-down.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group.tsx";
import { PopoverAnchor } from "../popover/popover.tsx";
import { useComboboxContext } from "./combobox-context.ts";

export type ComboboxInputProps = Omit<ComponentProps<typeof InputGroupInput>, "value" | "defaultValue" | "disabled">;

/** The text field. It takes `placeholder`, `id` and `aria-label` like an input. */
export function ComboboxInput(ownProps: ComboboxInputProps): ReactElement {
  const { onChange, onClick, onBlur, onKeyDown, ...props } = useDefaults("ComboboxInput", ownProps);
  const combobox = useComboboxContext();
  const listbox = useListboxContext();
  const keyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    if (event.defaultPrevented) {
      return;
    }
    if (combobox.removeLast !== undefined && event.key === "Backspace" && listbox.query === "") {
      combobox.removeLast();
    } else if (combobox.open) {
      listbox.onKeyDown(event);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      combobox.show();
    }
  };
  return (
    <PopoverAnchor asChild>
      <InputGroup
        ref={combobox.anchorRef}
        disabled={combobox.disabled}
        data-disabled={combobox.disabled}
        className={combobox.groupClassName}
      >
        {combobox.chips}
        <InputGroupInput
          // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an input with the ARIA combobox role is the APG editable combobox
          role="combobox"
          aria-expanded={combobox.open}
          aria-controls={combobox.open ? listbox.listId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={combobox.open ? listbox.activeId : undefined}
          autoComplete="off"
          disabled={combobox.disabled}
          value={combobox.editing ? listbox.query : combobox.display}
          onChange={(event) => {
            onChange?.(event);
            combobox.type(event.target.value);
          }}
          onClick={(event) => {
            onClick?.(event);
            combobox.show();
          }}
          onBlur={(event) => {
            onBlur?.(event);
            combobox.close();
          }}
          onKeyDown={keyDown}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <ContextGlyph name="chevron-down">{chevronDownGlyph}</ContextGlyph>
        </InputGroupAddon>
      </InputGroup>
    </PopoverAnchor>
  );
}
