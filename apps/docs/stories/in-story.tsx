import { useState } from "react";
import type { ReactElement, ReactNode } from "react";

/**
 * Gives overlays a portal container inside the story root instead of document.body, so the toolbar's preset and
 * light/dark theme reach them and the device checks (scoped to #storybook-root) cover the open overlay.
 */
export function InStory({ children }: { children: (container: HTMLElement) => ReactNode }): ReactElement {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return <div ref={setContainer}>{container ? children(container) : null}</div>;
}
