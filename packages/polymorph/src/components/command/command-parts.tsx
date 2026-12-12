"use client";

import type { ComponentProps, ReactElement } from "react";

import { useListboxContext, useListboxItem, useListboxSync } from "../../hooks/use-listbox.ts";
import { searchGlyph } from "../../icons/builtin/search.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { Slot, Slottable } from "../../lib/slot.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { listboxVariants } from "../combobox/combobox.styles.ts";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group.tsx";
import { KbdGroup, Kbd } from "../kbd/kbd.tsx";

// The same markup as the combobox group: it reads no combobox state.
export { ComboboxGroup as CommandGroup } from "../combobox/combobox-item.tsx";
export type { ComboboxGroupProps as CommandGroupProps } from "../combobox/combobox-item.tsx";

export type CommandInputProps = Omit<ComponentProps<typeof InputGroupInput>, "value" | "defaultValue">;

/** The search field. It takes `placeholder` and `aria-label` like an input. */
export function CommandInput(ownProps: CommandInputProps): ReactElement {
  const { onChange, onKeyDown, ...props } = useDefaults("CommandInput", ownProps);
  const listbox = useListboxContext();
  return (
    <InputGroup>
      <InputGroupAddon>
        <ContextGlyph name="search" className="size-4">
          {searchGlyph}
        </ContextGlyph>
      </InputGroupAddon>
      <InputGroupInput
        data-slot="command-input"
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an input with the ARIA combobox role is the APG editable combobox
        role="combobox"
        aria-expanded
        aria-controls={listbox.listId}
        aria-autocomplete="list"
        aria-activedescendant={listbox.activeId}
        autoComplete="off"
        value={listbox.query}
        onChange={(event) => {
          onChange?.(event);
          listbox.setQuery(event.target.value);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) {
            listbox.onKeyDown(event);
          }
        }}
        {...props}
      />
    </InputGroup>
  );
}

export type CommandListProps = ComponentProps<"div"> & {
  /** Shown when no item is left; the app writes it. */
  emptyText: string;
};

/** The list of items and the empty text. */
export function CommandList(ownProps: CommandListProps): ReactElement {
  const { className, emptyText, ...props } = useDefaults("CommandList", ownProps);
  // oxlint-disable-next-line node/no-sync -- a React hook, not a blocking call
  const listProps = useListboxSync();
  const { empty } = useListboxContext();
  const styles = listboxVariants();
  return (
    <>
      <div
        data-slot="command-list"
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a div list, styled by us
        role="listbox"
        {...listProps}
        className={styles.list({ className: cn("max-h-80", className) })}
        {...props}
      />
      {empty ? <p className={styles.empty()}>{emptyText}</p> : null}
    </>
  );
}

export type CommandItemProps = Omit<ComponentProps<"div">, "role" | "id"> & {
  /** The text the query matches; defaults to the children when they are a string. Set it with `asChild`. */
  textValue?: string | undefined;
  disabled?: boolean | undefined;
  onSelect?: (() => void) | undefined;
  /** Shortcut hint at the end, e.g. `["Ctrl", "N"]`. */
  keys?: readonly string[] | undefined;
  /** Render the item on the child (a link) instead of a `<div>`. */
  asChild?: boolean | undefined;
};

export function CommandItem(ownProps: CommandItemProps): ReactElement | null {
  const {
    className,
    textValue,
    disabled = false,
    onSelect,
    keys,
    asChild = false,
    children,
    onClick,
    ...props
  } = useDefaults("CommandItem", ownProps);
  const { hidden, optionProps } = useListboxItem(textValue ?? (typeof children === "string" ? children : ""), disabled);
  if (hidden) {
    return null;
  }
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="command-item"
      aria-selected={optionProps["data-active"]}
      className={listboxVariants().item({ className: cn("ps-2", className) })}
      onClick={(event: React.MouseEvent<HTMLDivElement>) => {
        onClick?.(event);
        if (!disabled) {
          onSelect?.();
        }
      }}
      {...props}
      {...optionProps}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an <option> cannot hold a styled row outside a <select>
      role="option"
    >
      <Slottable>{children}</Slottable>
      {keys === undefined ? null : (
        <KbdGroup className="ms-auto">
          {keys.map((name) => (
            <Kbd key={name}>{name}</Kbd>
          ))}
        </KbdGroup>
      )}
    </Comp>
  );
}
