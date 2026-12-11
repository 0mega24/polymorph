import { useCallback, useSyncExternalStore } from "react";

// The server can't know the viewport, so it renders the compact form; the client upgrades after hydration.
const serverSnapshot = (): boolean => false;

/** Whether a CSS media query matches, kept in sync as it changes. `false` on the server. */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = globalThis.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => {
        list.removeEventListener("change", onChange);
      };
    },
    [query],
  );
  const snapshot = useCallback(() => globalThis.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}
