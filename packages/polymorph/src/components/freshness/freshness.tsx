"use client";

import { useEffect, useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { RelativeTime } from "../relative-time/relative-time.tsx";

export type FreshnessLabels = { live: string; updated: string; stale: string; reconnecting: string };

export type FreshnessProps = Omit<ComponentProps<"span">, "children"> & {
  /** When the data last changed, ISO 8601. */
  updatedAt: string;
  /** Seconds after `updatedAt` when the data counts as stale. Default 60. */
  staleAfter?: number;
  /** The stream: `open` says "Live" while fresh, `reconnecting` says "Reconnecting…". Leave it out for polled data. */
  connection?: "open" | "reconnecting";
  /** The words; set them app-wide with component defaults. Default: English. */
  labels?: FreshnessLabels;
  /** Fixes the clock, ISO 8601; no timer runs. Set it in tests and stories. */
  now?: string;
  /** BCP 47 locale for the age text. */
  locale?: string;
};

const ENGLISH: FreshnessLabels = { live: "Live", updated: "Updated", stale: "Stale", reconnecting: "Reconnecting…" };
const SECOND_MS = 1000;
const MINUTE_MS = 60_000;
const SLOW_TICK_MS = 15_000;
const SEPARATOR = "·";

type State = "live" | "updated" | "stale" | "reconnecting";

function stateOf(connection: FreshnessProps["connection"], stale: boolean): State {
  if (connection === "reconnecting") {
    return "reconnecting";
  }
  if (stale) {
    return "stale";
  }
  return connection === "open" ? "live" : "updated";
}

// ms until the text can change; Infinity when it cannot.
function nextDelay(live: boolean, age: number, untilStale: number): number {
  if (live && untilStale !== Infinity) {
    return untilStale; // Live and fresh: the text stays the same until the stale boundary.
  }
  return Math.min(age < MINUTE_MS ? SECOND_MS : SLOW_TICK_MS, untilStale);
}

/**
 * How fresh the data is: a word (Live, Updated, Stale, Reconnecting…) and, except for Live, its age. It re-renders only
 * when its text can change. The age text may differ after hydration (server and client clocks differ); `RelativeTime`
 * allows that.
 */
export function Freshness(ownProps: FreshnessProps): ReactElement {
  const {
    className,
    updatedAt,
    staleAfter = 60,
    connection,
    labels = ENGLISH,
    now,
    locale,
    ...props
  } = useDefaults("Freshness", ownProps);
  const [clock, setClock] = useState(() => Date.now());
  const updatedMs = Date.parse(updatedAt);
  const staleMs = updatedMs + staleAfter * SECOND_MS;
  const fixed = now !== undefined;

  useEffect(() => {
    const timer: { id?: ReturnType<typeof setTimeout> } = {};
    const arm = (): void => {
      const time = Date.now();
      setClock(time);
      // Stale means age > staleAfter, so the boundary is 1 ms past `staleMs`.
      const untilStale = staleMs >= time ? staleMs - time + 1 : Infinity;
      timer.id = setTimeout(arm, nextDelay(connection === "open", time - updatedMs, untilStale));
    };
    if (!fixed && !Number.isNaN(updatedMs)) {
      arm();
    }
    return () => {
      clearTimeout(timer.id);
    };
  }, [fixed, updatedMs, staleMs, connection]);

  const clockMs = fixed ? Date.parse(now) : clock;
  const stale = clockMs > staleMs;
  const state = stateOf(connection, stale);
  return (
    <span
      data-slot="freshness"
      data-state={state}
      data-stale={stale ? "" : undefined}
      className={cn(stale ? "font-medium text-signal" : "text-muted-foreground", className)}
      {...props}
    >
      <output data-slot="freshness-label">{labels[state]}</output>
      {state === "live" ? null : (
        <>
          {" "}
          <span aria-hidden="true">{SEPARATOR}</span>{" "}
          <RelativeTime
            date={updatedAt}
            now={new Date(clockMs).toISOString()}
            {...(locale === undefined ? {} : { locale })}
          />
        </>
      )}
    </span>
  );
}
