import { useLayoutEffect } from "react";
import type { ReactElement } from "react";

import { BlocksPage } from "../blocks.tsx";

/** The Blocks page, and a layout effect that runs in the commit: its end is the end of hydration. */
export function Mark({ onCommit }: { onCommit: () => void }): ReactElement {
  useLayoutEffect(onCommit, [onCommit]);
  return <BlocksPage />;
}
