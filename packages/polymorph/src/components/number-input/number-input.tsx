"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps, ReactElement, RefObject } from "react";

import { minusGlyph } from "../../icons/builtin/minus.tsx";
import { plusGlyph } from "../../icons/builtin/plus.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../input-group/input-group.tsx";

export type NumberInputProps = Omit<ComponentProps<"input">, "type"> & {
  /** Name of the button that lowers the value. */
  decrementLabel: string;

  /** Name of the button that raises the value. */
  incrementLabel: string;
};

// Hides the native spin buttons: our own buttons replace them.
const noSpin =
  "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none";

/** Native listener: React's onWheel is passive, so it cannot cancel the change. Only a focused field is
 * locked; otherwise the page could not scroll over it. */
function useWheelLock(ref: RefObject<HTMLInputElement | null>): void {
  useEffect(() => {
    const input = ref.current;
    const block = (event: WheelEvent): void => {
      if (document.activeElement === input) {
        event.preventDefault();
      }
    };
    input?.addEventListener("wheel", block, { passive: false });
    return () => input?.removeEventListener("wheel", block);
  }, [ref]);
}

/** stepUp/stepDown clamp to min, max and step; the bubbling input event makes React call onChange. */
function step(input: HTMLInputElement | null, direction: "stepDown" | "stepUp"): void {
  if (input === null) {
    return;
  }
  const before = input.value;
  input[direction]();
  const after = input.value;
  // React's value tracker must still hold the old value, or it drops the event as "no change". Browsers
  // keep it old; happy-dom routes stepUp through the tracked setter. Reset it, then set the new value
  // through the prototype setter, which the tracker does not see.
  input.value = before;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, after);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

/** A number field with large step buttons (touch) that ignores the mouse wheel. */
export function NumberInput(ownProps: NumberInputProps): ReactElement {
  const { className, decrementLabel, incrementLabel, disabled, ...props } = useDefaults("NumberInput", ownProps);
  const inputRef = useRef<HTMLInputElement>(null);
  useWheelLock(inputRef);

  return (
    <InputGroup data-slot="number-input" className={className} disabled={disabled}>
      <InputGroupAddon>
        <InputGroupButton
          size="icon-xs"
          tabIndex={-1}
          disabled={disabled}
          aria-label={decrementLabel}
          onClick={() => {
            step(inputRef.current, "stepDown");
          }}
        >
          <ContextGlyph name="minus" className="size-4">
            {minusGlyph}
          </ContextGlyph>
        </InputGroupButton>
      </InputGroupAddon>
      <InputGroupInput
        {...props}
        disabled={disabled}
        ref={inputRef}
        type="number"
        inputMode="decimal"
        className={noSpin}
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          tabIndex={-1}
          disabled={disabled}
          aria-label={incrementLabel}
          onClick={() => {
            step(inputRef.current, "stepUp");
          }}
        >
          <ContextGlyph name="plus" className="size-4">
            {plusGlyph}
          </ContextGlyph>
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
