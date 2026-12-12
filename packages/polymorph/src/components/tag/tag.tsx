import type { ComponentProps, ReactElement } from "react";

import { closeGlyph } from "../../icons/builtin/close.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import type { VariantProps } from "../../lib/variants.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { badgeVariants } from "../badge/badge.styles.ts";

// A remove button needs its accessible name, so the two props come together.
type RemoveProps = { onRemove?: never; removeLabel?: never } | { onRemove: () => void; removeLabel: string };

export type TagProps = Omit<ComponentProps<"span">, "onRemove"> & VariantProps<typeof badgeVariants> & RemoveProps;

/** A chip that shows a value, with an optional button to remove it. */
export function Tag(ownProps: TagProps): ReactElement {
  const { className, variant, children, onRemove, removeLabel, ...props } = getDefaults("Tag", ownProps);
  return (
    <span
      data-slot="tag"
      // overflow-visible: the remove button's tap area would be clipped by Badge's overflow-hidden.
      className={badgeVariants({ variant, className: cn("overflow-visible", className) })}
      {...props}
    >
      <span className="min-w-0 truncate">{children}</span>
      {onRemove === undefined ? null : (
        <button
          type="button"
          data-slot="tag-remove"
          aria-label={removeLabel}
          onClick={() => {
            onRemove();
          }}
          className="hit-area -me-1 inline-flex size-4 shrink-0 items-center justify-center rounded-full outline-none hover:bg-foreground/10 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&>svg]:size-3"
        >
          <Glyph name="close">{closeGlyph}</Glyph>
        </button>
      )}
    </span>
  );
}
