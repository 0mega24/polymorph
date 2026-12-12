import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

export type MeterProps = ComponentProps<"meter">;

// The browser picks the state from low, high and optimum. Blink ignores a percentage height on the bar,
// so it has its own h-2. shortcut: a className height does not reach the fill in Chromium; add a size if asked.
const engines = [
  "[&::-webkit-meter-bar]:h-2 [&::-webkit-meter-bar]:rounded-full [&::-webkit-meter-bar]:border-0 [&::-webkit-meter-bar]:bg-none [&::-webkit-meter-bar]:bg-transparent",
  "[&::-webkit-meter-optimum-value]:h-full [&::-webkit-meter-optimum-value]:bg-none [&::-webkit-meter-optimum-value]:rounded-full [&::-webkit-meter-optimum-value]:bg-primary",
  "[&::-webkit-meter-suboptimum-value]:h-full [&::-webkit-meter-suboptimum-value]:bg-none [&::-webkit-meter-suboptimum-value]:rounded-full [&::-webkit-meter-suboptimum-value]:bg-signal",
  "[&::-webkit-meter-even-less-good-value]:h-full [&::-webkit-meter-even-less-good-value]:bg-none [&::-webkit-meter-even-less-good-value]:rounded-full [&::-webkit-meter-even-less-good-value]:bg-destructive",
  "[&::-moz-meter-bar]:bg-none [&::-moz-meter-bar]:rounded-full [&:-moz-meter-optimum::-moz-meter-bar]:bg-primary",
  "[&:-moz-meter-sub-optimum::-moz-meter-bar]:bg-signal [&:-moz-meter-sub-sub-optimum::-moz-meter-bar]:bg-destructive",
];

/** Give it a name: `aria-label` or `aria-labelledby`. A native `<meter>`: set `low`, `high` and `optimum` for the colours. */
export function Meter(ownProps: MeterProps): ReactElement {
  const { className, ...props } = getDefaults("Meter", ownProps);
  return (
    <meter
      data-slot="meter"
      className={cn(
        "block h-2 w-full appearance-none overflow-hidden rounded-full bg-primary/20 bg-none",
        engines,
        className,
      )}
      {...props}
    />
  );
}
