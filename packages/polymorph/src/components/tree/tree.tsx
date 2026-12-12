"use client";

import { useState } from "react";
import type { ComponentProps, MouseEvent, ReactElement, ReactNode } from "react";

import { useRovingFocus } from "../../hooks/use-roving-focus.ts";
import { chevronRightGlyph } from "../../icons/builtin/chevron-right.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { TreeProvider, useTree } from "./tree-context.ts";
import { treeItemKey } from "./tree-keys.ts";

// The roving focus owns these handlers on the tree and its items; an app's own would be overwritten.
type Owned = "onFocus" | "onKeyDown" | "tabIndex";

export type TreeProps = Omit<ComponentProps<"ul">, Owned> & {
  /** The selected item. Selection is on when `onValueChange` is given; leave both out for a tree with no selection. */
  value?: string | undefined;
  onValueChange?: ((value: string) => void) | undefined;
};

/**
 * A tree view (APG). Pass `aria-label`. Arrows, Home, End and typeahead move the focus; Right and Left open, close
 * and walk between levels (swapped in RTL). Not built: multi-select, link trees, drag and drop, lazy loading,
 * checkboxes, virtualization.
 */
export function Tree(ownProps: TreeProps): ReactElement {
  const { className, value, onValueChange, ...props } = useDefaults("Tree", ownProps);
  const { group, item } = useRovingFocus();
  // oxlint-disable-next-line react-perf/jsx-no-new-object-as-prop -- `item` is new each render, so a memo would never hold
  const context = { item, value, onValueChange };
  return (
    <TreeProvider value={context}>
      <ul role="tree" data-slot="tree" className={cn("flex flex-col outline-none", className)} {...props} {...group} />
    </TreeProvider>
  );
}

type TreeRowProps = { label: ReactNode; folder: boolean; open: boolean; selected: boolean };

function TreeRow({ label, folder, open, selected }: TreeRowProps): ReactElement {
  return (
    <div
      data-slot="tree-item-label"
      className={cn(
        "flex min-h-8 items-center gap-1 rounded-sm px-2 text-sm pointer-coarse:min-h-11",
        "[[role=treeitem]:focus-visible>&]:ring-2 [[role=treeitem]:focus-visible>&]:ring-ring",
        selected && "bg-accent text-accent-foreground",
      )}
    >
      {folder ? (
        <ContextGlyph name="chevron-right" className={open ? "rotate-90" : "rtl:rotate-180"}>
          {chevronRightGlyph}
        </ContextGlyph>
      ) : (
        <span className="size-[1em] shrink-0" />
      )}
      <span className="min-w-0 truncate">{label}</span>
    </div>
  );
}

export type TreeItemProps = Omit<ComponentProps<"li">, Owned | "value" | "onClick"> & {
  /** Unique in the tree; also the key for the roving focus. */
  value: string;
  /** The row text. An icon (an svg, no text) may come first. */
  label: ReactNode;
  /** Controlled open state of a folder. */
  expanded?: boolean | undefined;
  /** Open state at the start when uncontrolled. Default closed. */
  defaultExpanded?: boolean | undefined;
  onExpandedChange?: ((expanded: boolean) => void) | undefined;
};

/** One row. Nested `TreeItem` children make it a folder; closed folders do not render their children. */
export function TreeItem(ownProps: TreeItemProps): ReactElement {
  const {
    className,
    value,
    label,
    expanded,
    defaultExpanded = false,
    onExpandedChange,
    children,
    ...props
  } = useDefaults("TreeItem", ownProps);
  const tree = useTree();
  const [own, setOwn] = useState(defaultExpanded);
  const open = expanded ?? own;
  const folder = Boolean(children);
  const selectable = tree.onValueChange !== undefined;
  const setOpen = (next: boolean): void => {
    setOwn(next);
    onExpandedChange?.(next);
  };
  const activate = (): void => {
    tree.onValueChange?.(value);
    if (folder) {
      setOpen(!open);
    }
  };
  // The row's own click only: clicks in nested items bubble here too.
  const click = (event: MouseEvent<HTMLLIElement>): void => {
    if (event.target instanceof Element && event.target.closest('[role="treeitem"]') === event.currentTarget) {
      activate();
    }
  };
  const selected = selectable && tree.value === value;
  return (
    <li
      role="treeitem"
      data-slot="tree-item"
      aria-expanded={folder ? open : undefined}
      aria-selected={selectable ? tree.value === value : undefined}
      className={cn("outline-none", className)}
      {...props}
      {...tree.item(value)}
      onKeyDown={(event) => {
        treeItemKey(event, { folder, open, setOpen, activate });
      }}
      onClick={click}
    >
      <TreeRow label={label} folder={folder} open={open} selected={selected} />
      {folder && open ? (
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- APG tree: a nested ul needs role="group"
        <ul role="group" data-slot="tree-group" className="ps-4">
          {children}
        </ul>
      ) : null}
    </li>
  );
}
