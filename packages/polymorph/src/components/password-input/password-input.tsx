"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactElement } from "react";
import { flushSync } from "react-dom";

import { eyeOffGlyph } from "../../icons/builtin/eye-off.tsx";
import { eyeGlyph } from "../../icons/builtin/eye.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../input-group/input-group.tsx";
import type { InputGroupInputProps } from "../input-group/input-group.tsx";

export type PasswordInputProps = InputGroupInputProps & {
  /** Name of the show/hide toggle. It stays the same in both states (the pressed state says which one is on). */
  showLabel?: string;
};

/** A password field with a show/hide toggle. The value is hidden again when the form is submitted. */
export function PasswordInput(ownProps: PasswordInputProps): ReactElement {
  const { className, id, showLabel = "Show password", ...props } = useDefaults("PasswordInput", ownProps);
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const [shown, setShown] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Native listener, and flushSync: the field must be type=password before the browser reads it,
  // so that password managers see a password field.
  useEffect(() => {
    const form = toggleRef.current?.form;
    const hide = (): void => {
      // oxlint-disable-next-line node/no-sync -- React's flushSync, not a blocking call
      flushSync(() => {
        setShown(false);
      });
    };
    form?.addEventListener("submit", hide);
    return () => form?.removeEventListener("submit", hide);
  }, []);

  return (
    <InputGroup data-slot="password-input" className={className}>
      <InputGroupInput
        {...props}
        id={controlId}
        type={shown ? "text" : "password"}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          ref={toggleRef}
          size="icon-xs"
          data-slot="password-input-toggle"
          aria-pressed={shown}
          aria-controls={controlId}
          aria-label={showLabel}
          disabled={props.disabled}
          onClick={() => {
            setShown((was) => !was);
          }}
        >
          <ContextGlyph name={shown ? "eye-off" : "eye"} className="size-4">
            {shown ? eyeOffGlyph : eyeGlyph}
          </ContextGlyph>
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
