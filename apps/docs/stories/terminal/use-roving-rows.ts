import { useState } from "react";
import type { FocusEventHandler } from "react";

type RowProps = { "data-row": ""; tabIndex: 0 | -1; onFocus: FocusEventHandler };

/** Roving focus for the rows of one list: one row has tabIndex 0, the others -1. Moving is done by the caller. */
export function useRovingRows(): (index: number) => RowProps {
  const [current, setCurrent] = useState(0);
  return (index) => ({
    "data-row": "",
    tabIndex: index === current ? 0 : -1,
    onFocus: () => {
      setCurrent(index);
    },
  });
}
