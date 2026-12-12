"use client";

import { useId } from "react";
import type { ComponentProps, ReactElement } from "react";

import { useListboxItem } from "../../hooks/use-listbox.ts";
import { checkGlyph } from "../../icons/builtin/check.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { useComboboxContext } from "./combobox-context.ts";
import { listboxVariants } from "./combobox.styles.ts";

export type ComboboxGroupProps = ComponentProps<"div"> & { label: string };

/** A labelled run of items. It hides itself when none of its items matches. */
export function ComboboxGroup(ownProps: ComboboxGroupProps): ReactElement {
  const { className, label, children, ...props } = useDefaults("ComboboxGroup", ownProps);
  const labelId = useId();
  const styles = listboxVariants();
  return (
    <div
      data-slot="combobox-group"
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- fieldset would add a border and legend styles
      role="group"
      aria-labelledby={labelId}
      className={styles.group({ className })}
      {...props}
    >
      <div id={labelId} aria-hidden="true" className={styles.groupLabel()}>
        {label}
      </div>
      {children}
    </div>
  );
}

export type ComboboxItemProps = Omit<ComponentProps<"div">, "role" | "id"> & {
  value: string;
  /** The text the query matches; defaults to the children when they are a string, else to `value`. */
  textValue?: string | undefined;
  disabled?: boolean | undefined;
};

export function ComboboxItem(ownProps: ComboboxItemProps): ReactElement | null {
  const {
    className,
    value,
    textValue,
    disabled = false,
    children,
    onClick,
    ...props
  } = useDefaults("ComboboxItem", ownProps);
  const combobox = useComboboxContext();
  const { hidden, optionProps } = useListboxItem(
    textValue ?? (typeof children === "string" ? children : value),
    disabled,
  );
  if (hidden) {
    return null;
  }
  const selected = combobox.selected(value);
  const styles = listboxVariants();
  return (
    // oxlint-disable-next-line jsx-a11y/interactive-supports-focus, jsx-a11y/click-events-have-key-events -- focus stays in the input (aria-activedescendant); its keys run the click
    <div
      data-slot="combobox-item"
      aria-selected={selected}
      className={styles.item({ className })}
      onClick={(event) => {
        onClick?.(event);
        if (!disabled) {
          combobox.select(value);
        }
      }}
      {...props}
      {...optionProps}
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an <option> cannot hold a styled row outside a <select>
      role="option"
    >
      {selected ? (
        <span className={styles.indicator()}>
          <ContextGlyph name="check" className="size-4">
            {checkGlyph}
          </ContextGlyph>
        </span>
      ) : null}
      {children}
    </div>
  );
}
