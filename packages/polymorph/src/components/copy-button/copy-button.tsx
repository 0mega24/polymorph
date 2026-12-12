"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactElement } from "react";

import { checkGlyph } from "../../icons/builtin/check.tsx";
import { copyGlyph } from "../../icons/builtin/copy.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { useDefaults } from "../../provider/defaults.ts";
import { Button } from "../button/button.tsx";
import type { ButtonProps } from "../button/button.tsx";

export type CopyButtonProps = Omit<ButtonProps, "asChild" | "children" | "value"> & {
  /** The text that goes to the clipboard. */
  value: string;
  /** Button text, e.g. "Copy key". */
  label: string;
  /** Button text and screen-reader message for 2 s after a copy, e.g. "Copied". */
  copiedLabel: string;
};

const COPIED_MS = 2000;

/** A button that copies `value`. The status text sits outside the button so its name does not change. */
export function CopyButton(ownProps: CopyButtonProps): ReactElement {
  const { value, label, copiedLabel, onClick, type = "button", ...props } = useDefaults("CopyButton", ownProps);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    () => () => {
      clearTimeout(timer.current);
    },
    [],
  );

  const write = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Insecure context or refused permission: stay idle.
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
    }, COPIED_MS);
  };

  const copy = (event: MouseEvent<HTMLButtonElement>): void => {
    onClick?.(event);
    if (!event.defaultPrevented) {
      // oxlint-disable-next-line no-void -- write() handles its own errors
      void write();
    }
  };

  return (
    <>
      <Button data-slot="copy-button" data-state={copied ? "copied" : "idle"} type={type} onClick={copy} {...props}>
        <ContextGlyph name={copied ? "check" : "copy"}>{copied ? checkGlyph : copyGlyph}</ContextGlyph>
        {copied ? copiedLabel : label}
      </Button>
      <output data-slot="copy-button-status" className="sr-only">
        {copied ? copiedLabel : ""}
      </output>
    </>
  );
}
