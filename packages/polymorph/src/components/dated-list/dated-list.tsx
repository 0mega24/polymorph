import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { Slot, Slottable } from "../../lib/slot.tsx";
import { getDefaults } from "../../provider/component-defaults.ts";

/** A list of dated rows (archives, work lists). The shape decides the rows: hairlines, tinted tiles or striped pills. */
export function DatedList(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("DatedList", ownProps);
  return <div data-slot="dated-list" className={cn("@container flex flex-col", className)} {...props} />;
}

export type DatedRowProps = Omit<ComponentProps<"a">, "title"> & {
  date: ReactNode;
  title: ReactNode;
  /** A line under the title. */
  text?: ReactNode;
  /** Right-hand detail (a category, a reading time). It moves under the title on narrow containers. */
  meta?: ReactNode;
  /** Render the row on the child link (e.g. a router link) instead of an `<a>`. */
  asChild?: boolean;
};

/** One row: date, title with text, meta. A link; the container (not the screen) decides when the meta gets its own column. */
export function DatedRow(ownProps: DatedRowProps): ReactElement {
  const { className, date, title, text, meta, asChild = false, children, ...props } = getDefaults("DatedRow", ownProps);
  const Comp = asChild ? Slot : "a";
  return (
    <Comp
      data-slot="dated-row"
      className={cn(
        "grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-x-5 gap-y-1 border-t py-4 text-inherit no-underline last:border-b @expanded:grid-cols-[7rem_minmax(0,1fr)_auto]",
        className,
      )}
      {...props}
    >
      <span data-slot="dated-row-date" className="font-numeral text-muted-foreground">
        {date}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <b data-slot="dated-row-title" className="font-semibold">
          {title}
        </b>
        {text === undefined ? null : <span className="text-muted-foreground">{text}</span>}
      </span>
      {meta === undefined ? null : (
        <span
          data-slot="dated-row-meta"
          className="col-start-2 font-numeral text-[0.9em] text-muted-foreground @expanded:col-start-auto"
        >
          {meta}
        </span>
      )}
      <Slottable>{children}</Slottable>
    </Comp>
  );
}
