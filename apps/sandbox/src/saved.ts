import { useSyncExternalStore } from "react";

export type Saved<Value> = {
  readonly get: () => Value;
  readonly set: (value: Value) => void;
  readonly use: () => Value;
};

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    // Blocked storage or broken JSON: start from the first value.
    return undefined;
  }
}

/** A value that stays in the browser. `parse` turns what was stored into a valid value, or gives the first one. */
export function saved<Value>(key: string, parse: (stored: unknown) => Value): Saved<Value> {
  let value = parse(read(key));
  const listeners = new Set<() => void>();
  const get = (): Value => value;
  const subscribe = (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  return {
    get,
    set: (next) => {
      value = next;
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Blocked or full storage: the app works, it only forgets on reload.
      }
      for (const listener of listeners) {
        listener();
      }
    },
    use: () => useSyncExternalStore(subscribe, get, get),
  };
}
