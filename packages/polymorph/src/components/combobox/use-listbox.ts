import { createContext, useContext, useId, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, RefObject } from "react";

/** The engine of an editable combobox with a listbox popup (APG): focus stays in the input, the active option is an id. */
export type Listbox = {
  /** Id of the `role="listbox"` element. */
  listId: string;
  listRef: RefObject<HTMLDivElement | null>;
  query: string;
  setQuery: (query: string) => void;
  /** False when the app filters (async): items never hide themselves. */
  filter: boolean;
  activeId: string | undefined;
  setActiveId: (id: string | undefined) => void;
  /** True when the list shows no option; set by `useListboxSync`. */
  empty: boolean;
  setEmpty: (empty: boolean) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
};

export const ListboxContext = createContext<Listbox | undefined>(undefined);

// The DOM is the collection: options in document order, with no item registry.
const OPTIONS = '[role="option"]:not([aria-disabled="true"])';

function optionsOf(list: HTMLElement | null): HTMLElement[] {
  return list ? [...list.querySelectorAll<HTMLElement>(OPTIONS)] : [];
}

/** `onQueryChange` runs next to every `setQuery`, so a root does not repeat the call. */
export function useListbox(filter: boolean, onQueryChange?: (query: string) => void): Listbox {
  const listId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const changeQuery = (next: string): void => {
    setQuery(next);
    onQueryChange?.(next);
  };
  const [activeId, setActiveId] = useState<string>();
  const [empty, setEmpty] = useState(false);
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === "Enter") {
      const active = optionsOf(listRef.current).find((option) => option.id === activeId);
      if (active) {
        event.preventDefault();
        // A click runs the item's own handler (an `asChild` link navigates).
        active.click();
      }
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const options = optionsOf(listRef.current);
      const index = options.findIndex((option) => option.id === activeId) + (event.key === "ArrowDown" ? 1 : -1);
      const next = options[Math.min(Math.max(index, 0), options.length - 1)];
      setActiveId(next?.id);
      next?.scrollIntoView?.({ block: "nearest" });
    }
  };
  return { listId, listRef, query, setQuery: changeQuery, filter, activeId, setActiveId, empty, setEmpty, onKeyDown };
}

export function useListboxContext(): Listbox {
  const listbox = useContext(ListboxContext);
  if (!listbox) {
    throw new Error("Listbox parts must be used inside a Combobox or a Command.");
  }
  return listbox;
}

type ListProps = {
  id: string;
  ref: RefObject<HTMLDivElement | null>;
  onMouseDown: (event: MouseEvent) => void;
};

/**
 * Call it in the part that renders the list element and spread its result there. After each render it keeps the
 * active option and `empty` true.
 */
export function useListboxSync(): ListProps {
  const { listId, listRef, query, activeId, setActiveId, empty, setEmpty } = useListboxContext();
  const lastQuery = useRef(query);
  // No deps: items hide and show in their own renders, so the DOM can change on any render.
  useLayoutEffect(() => {
    const options = optionsOf(listRef.current);
    const first = options[0]?.id;
    const queryChanged = lastQuery.current !== query;
    lastQuery.current = query;
    if ((queryChanged || !options.some((option) => option.id === activeId)) && first !== activeId) {
      setActiveId(first);
    }
    if (empty !== (options.length === 0)) {
      setEmpty(options.length === 0);
    }
  });
  return {
    id: listId,
    ref: listRef,
    // Focus stays in the input, also on a mouse down on the scrollbar, a group label or the padding.
    onMouseDown: (event: MouseEvent): void => {
      event.preventDefault();
    },
  };
}

type ListboxItem = {
  /** The item renders nothing. */
  hidden: boolean;
  /** Go on the element; the item adds `onClick` and `aria-selected`. */
  optionProps: {
    id: string;
    role: "option";
    "aria-disabled": boolean | undefined;
    "data-active": boolean;
    onPointerMove: () => void;
  };
};

/** `query` is the text to match; it defaults to the query of the listbox (a Command item strips its `>` mode). */
export function useListboxItem(text: string, disabled: boolean, query?: string): ListboxItem {
  const { filter, query: contextQuery, activeId, setActiveId } = useListboxContext();
  const id = useId();
  const hidden = filter && !text.toLowerCase().includes((query ?? contextQuery).trim().toLowerCase());
  const optionProps = {
    id,
    role: "option" as const,
    "aria-disabled": disabled ? true : undefined,
    "data-active": activeId === id,
    onPointerMove: (): void => {
      if (!disabled && activeId !== id) {
        setActiveId(id);
      }
    },
  };
  return { hidden, optionProps };
}
