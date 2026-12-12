import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

// oxlint-disable-next-line no-magic-numbers -- the five scores are the whole API
const SCORES = [0, 1, 2, 3, 4] as const;
// Static class strings, so Tailwind sees them. The index is the score.
const FILLED = ["bg-destructive", "bg-destructive", "bg-primary", "bg-primary", "bg-primary"] as const;

export type PasswordStrengthProps = Omit<ComponentProps<"div">, "children"> & {
  /** 0 to 4. The app or the server computes it; this part only shows it. */
  score: (typeof SCORES)[number];
  /** One text for each score, from 0 to 4. */
  labels: readonly [string, string, string, string, string];
};

/** Set `aria-describedby` on the password input to this part's `id`. */
export function PasswordStrength(ownProps: PasswordStrengthProps): ReactElement {
  const { className, score, labels, ...props } = getDefaults("PasswordStrength", ownProps);
  return (
    <div data-slot="password-strength" data-score={score} className={cn("grid gap-1.5 text-sm", className)} {...props}>
      <div aria-hidden="true" className="flex gap-1">
        {SCORES.slice(1).map((segment) => (
          <span
            key={segment}
            data-slot="password-strength-segment"
            data-filled={segment <= score ? "" : undefined}
            className={cn("h-1.5 flex-1 rounded-full", segment <= score ? FILLED[score] : "bg-muted")}
          />
        ))}
      </div>
      <output data-slot="password-strength-label" className="text-muted-foreground">
        {labels[score]}
      </output>
    </div>
  );
}
