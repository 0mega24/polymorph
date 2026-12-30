import { useSyncExternalStore } from "react";

const ROUTES = ["dashboard", "board", "inbox", "settings", "landing"] as const;
export type Route = (typeof ROUTES)[number];

const isRoute = (value: string): value is Route => ROUTES.some((route) => route === value);

function current(): Route {
  const hash = globalThis.location.hash.slice(1);
  return isRoute(hash) ? hash : "dashboard";
}

function subscribe(onChange: () => void): () => void {
  globalThis.addEventListener("hashchange", onChange);
  return () => {
    globalThis.removeEventListener("hashchange", onChange);
  };
}

/** The current screen, from the URL hash (#dashboard, #inbox, …). */
export function useRoute(): Route {
  return useSyncExternalStore(subscribe, current, () => "dashboard");
}
