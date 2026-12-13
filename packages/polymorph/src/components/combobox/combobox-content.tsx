"use client";

import type { ComponentProps, ReactElement } from "react";

import { useListboxContext, useListboxSync } from "../../hooks/use-listbox.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { PopoverContent } from "../popover/popover.tsx";
import type { PopoverContentProps } from "../popover/popover.tsx";
import { useComboboxContext } from "./combobox-context.ts";
import { listboxVariants } from "./combobox.styles.ts";

function ComboboxList(props: ComponentProps<"div">): ReactElement {
  // oxlint-disable-next-line node/no-sync -- a React hook, not a blocking call
  const listProps = useListboxSync();
  const { multiple } = useComboboxContext();
  return (
    <div
      data-slot="combobox-list"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a div popup, positioned and styled by us
      role="listbox"
      aria-multiselectable={multiple || undefined}
      {...listProps}
      className={listboxVariants().list()}
      {...props}
    />
  );
}

export type ComboboxContentProps = Omit<PopoverContentProps, "role"> & {
  /** Shown when no option is left; the app writes it. */
  emptyText: string;
};

/** The popup under the input: the list of options and the empty text. */
export function ComboboxContent(ownProps: ComboboxContentProps): ReactElement {
  const { className, children, emptyText, ...props } = useDefaults("ComboboxContent", ownProps);
  const combobox = useComboboxContext();
  const { empty } = useListboxContext();
  const styles = listboxVariants();
  return (
    <PopoverContent
      data-slot="combobox-content"
      // The listbox inside is the popup; a dialog role around it would hide it from the combobox pattern.
      role="presentation"
      align="start"
      className={styles.content({ className })}
      // Focus stays on the input. A click on the input group is not outside: it would close and reopen the popup.
      onOpenAutoFocus={(event) => {
        event.preventDefault();
      }}
      onCloseAutoFocus={(event) => {
        event.preventDefault();
      }}
      onInteractOutside={(event) => {
        if (event.target instanceof Node && combobox.anchorRef.current?.contains(event.target) === true) {
          event.preventDefault();
        }
      }}
      {...props}
    >
      <ComboboxList>{children}</ComboboxList>
      {empty ? <p className={styles.empty()}>{emptyText}</p> : null}
    </PopoverContent>
  );
}
