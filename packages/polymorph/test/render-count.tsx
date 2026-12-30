// Render counts for tests: wrap each part in <Counted id> (a React Profiler), act, then read counts().
// A part is listed only when React rendered something inside it, so counts() also proves which parts stayed idle.
import { Profiler } from "react";
import type { ReactElement, ReactNode } from "react";

type Counter = {
  Counted: (props: { id: string; children: ReactNode }) => ReactElement;
  /** Commits per part id since the last reset. */
  counts: () => Record<string, number>;
  reset: () => void;
  /** Resets, runs one user action, and returns the commits it caused. */
  after: (action: () => unknown) => Promise<Record<string, number>>;
};

export function renderCounter(): Counter {
  const commits = new Map<string, number>();
  const onRender = (id: string): void => {
    commits.set(id, (commits.get(id) ?? 0) + 1);
  };
  function Counted({ id, children }: { id: string; children: ReactNode }): ReactElement {
    return (
      <Profiler id={id} onRender={onRender}>
        {children}
      </Profiler>
    );
  }
  return {
    Counted,
    counts: () => Object.fromEntries(commits),
    reset: () => {
      commits.clear();
    },
    after: async (action) => {
      commits.clear();
      await action();
      return Object.fromEntries(commits);
    },
  };
}

/** What broke the limits: a part that rendered more often than its limit, or that has no limit, or that did not render. */
export function overLimit(counts: Record<string, number>, limits: Record<string, number>): string[] {
  const ids = new Set([...Object.keys(counts), ...Object.keys(limits)]);
  return [...ids]
    .filter((id) => {
      const count = counts[id] ?? 0;
      return count === 0 || count > (limits[id] ?? 0);
    })
    .map((id) => `${id}: ${counts[id] ?? 0} renders, limit ${limits[id] ?? 0}`);
}
