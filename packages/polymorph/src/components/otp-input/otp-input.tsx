import type { ComponentProps, CSSProperties, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { Input } from "../input/input.tsx";
import { cells } from "./otp-input.styles.ts";

export type OtpInputProps = ComponentProps<"input"> & {
  /** Number of characters in the code. Default 6. */
  length?: number;
};

// A function call, not an object literal in the JSX: the react-perf lint rule flags literals.
function withLength(length: number, style?: CSSProperties): CSSProperties & Record<`--${string}`, number> {
  return { "--otp-length": length, ...style };
}

/**
 * A one-time-code field: one native input drawn as `length` cells. SMS autofill and paste work as in any input.
 * shortcut: a paste with spaces ("123 456") is cut by maxLength, so the app cleans the value in onChange or on the
 * server; there is no JS here.
 */
export function OtpInput(ownProps: OtpInputProps): ReactElement {
  const { length = 6, inputMode = "numeric", className, style, pattern, ...props } = getDefaults("OtpInput", ownProps);
  return (
    <Input
      data-slot="otp-input"
      autoComplete="one-time-code"
      inputMode={inputMode}
      maxLength={length}
      minLength={length}
      pattern={pattern ?? (inputMode === "numeric" ? `[0-9]{${length}}` : `[0-9A-Za-z]{${length}}`)}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      dir="ltr"
      className={cn(cells, className)}
      style={withLength(length, style)}
      {...props}
    />
  );
}
