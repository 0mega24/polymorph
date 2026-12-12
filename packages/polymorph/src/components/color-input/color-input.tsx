"use client";

import { useId, useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { useDefaults } from "../../provider/defaults.ts";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group/input-group.tsx";
import { parseHex } from "./parse-hex.ts";

// A round swatch; the browser's own frame and padding go, the border stays so a white colour is visible.
// text-base: a colour input has no text, but iOS Safari zoom checks read its font size.
const swatch = [
  "hit-area size-5 shrink-0 text-base cursor-pointer appearance-none rounded-full border-0 bg-transparent p-0 outline-none",
  "focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed",
  "[&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border [&::-webkit-color-swatch]:border-input",
  "[&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border [&::-moz-color-swatch]:border-input",
].join(" ");

/** What the text field shows: the text being typed, or `value`. A valid draft is reported as `#rrggbb`. */
function useDraft(value: string, onValueChange: (value: string) => void) {
  // null while the field shows `value`.
  const [draft, setDraft] = useState<string | null>(null);
  // A new value from outside replaces a draft that does not already mean it.
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    if (draft !== null && parseHex(draft) !== value) {
      setDraft(null);
    }
  }
  return {
    text: draft ?? value,
    type(text: string): void {
      setDraft(text);
      const parsed = parseHex(text);
      if (parsed !== null) {
        onValueChange(parsed);
      }
    },
    reset(): void {
      setDraft(null);
    },
  };
}

export type ColorInputProps = Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "list" | "name"
> & {
  /** Goes on the native colour input, which always holds a valid `#rrggbb`. */
  name?: string;
  /** The colour as `#rrggbb`. */
  value: string;
  onValueChange: (value: string) => void;
  /** Accessible name of the colour picker. */
  pickerLabel: string;
  /** Colours that the picker offers as suggestions. */
  swatches?: readonly string[];
};

/** A colour field: a native picker plus a hex text field. Both report `#rrggbb` in lowercase. */
export function ColorInput(ownProps: ColorInputProps): ReactElement {
  const { className, name, value, onValueChange, pickerLabel, swatches, onBlur, ...props } = useDefaults(
    "ColorInput",
    ownProps,
  );
  const listId = useId();
  const draft = useDraft(value, onValueChange);

  return (
    <InputGroup data-slot="color-input" className={className}>
      <InputGroupAddon>
        <input
          type="color"
          data-slot="color-input-picker"
          className={swatch}
          name={name}
          value={value}
          list={listId}
          aria-label={pickerLabel}
          disabled={props.disabled}
          onChange={(event) => {
            onValueChange(event.currentTarget.value.toLowerCase());
          }}
        />
      </InputGroupAddon>
      <InputGroupInput
        {...props}
        className="font-mono"
        value={draft.text}
        maxLength={7}
        spellCheck={false}
        autoComplete="off"
        onChange={(event) => {
          draft.type(event.currentTarget.value);
        }}
        onBlur={(event) => {
          draft.reset();
          onBlur?.(event);
        }}
      />
      {swatches === undefined ? null : (
        <datalist id={listId}>
          {swatches.map((color) => (
            // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- a datalist option is a suggestion; the value is its text
            <option key={color} value={color} />
          ))}
        </datalist>
      )}
    </InputGroup>
  );
}
