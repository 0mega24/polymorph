import { createContext, useContext } from "react";

import type { useRovingFocus } from "../../hooks/use-roving-focus.ts";

export type TreeContextValue = {
  item: ReturnType<typeof useRovingFocus>["item"];
  value: string | undefined;
  onValueChange: ((value: string) => void) | undefined;
};

const TreeContext = createContext<TreeContextValue | null>(null);

export const TreeProvider = TreeContext;

export function useTree(): TreeContextValue {
  const tree = useContext(TreeContext);
  if (!tree) {
    throw new Error("TreeItem must be inside a Tree");
  }
  return tree;
}
