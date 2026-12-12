import type { ComponentProps, ReactElement } from "react";

import { checkGlyph } from "../../icons/builtin/check.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { Slot } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";

const markerState = {
  done: "border-primary bg-primary text-primary-foreground before:hidden",
  current: "border-primary bg-primary text-primary-foreground",
  todo: "border-input text-muted-foreground",
} as const;

export type StepsItemProps = ComponentProps<"li"> & {
  /** Default `todo`. */
  state?: keyof typeof markerState;
  /** Render the child element (e.g. a link) as the label instead of a `<span>`. */
  asChild?: boolean;
};

/** Pass `aria-label` so the list has a name. The app keeps the current step in its own state. */
export function Steps(ownProps: ComponentProps<"ol">): ReactElement {
  const { className, ...props } = getDefaults("Steps", ownProps);
  // Items wrap to full width on a narrow container and share the row from @md (a container
  // query styles only descendants, so the list itself cannot switch to a row).
  return (
    <ol
      data-slot="steps"
      className={cn("@container/steps flex flex-wrap gap-x-6 gap-y-4 [counter-reset:step]", className)}
      {...props}
    />
  );
}

/**
 * One step. Screen readers get done and todo from the list order and the one `aria-current="step"`
 * label; the marker is hidden from them.
 */
export function StepsItem(ownProps: StepsItemProps): ReactElement {
  const { className, state = "todo", asChild = false, children, ...props } = getDefaults("StepsItem", ownProps);
  const Label = asChild ? Slot : "span";
  return (
    <li
      data-slot="steps-item"
      data-state={state}
      className={cn(
        "flex w-full items-center gap-3 text-sm [counter-increment:step] @md/steps:w-auto @md/steps:flex-1",
        className,
      )}
      {...props}
    >
      <span
        data-slot="steps-marker"
        aria-hidden="true"
        className={cn(
          "grid size-6 shrink-0 place-content-center rounded-full border text-xs font-medium before:content-[counter(step)]",
          markerState[state],
        )}
      >
        {state === "done" ? (
          <Glyph name="check" className="size-3.5">
            {checkGlyph}
          </Glyph>
        ) : null}
      </span>
      <Label
        data-slot="steps-label"
        aria-current={state === "current" ? "step" : undefined}
        className={cn(
          "min-w-0 wrap-break-word",
          asChild && "hit-area",
          state === "todo" ? "text-muted-foreground" : "font-medium",
        )}
      >
        {children}
      </Label>
    </li>
  );
}
