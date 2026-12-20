"use client";

import { useMemo, useState } from "react";
import type { KeyboardEvent, PointerEvent, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { isValue, nearestIndex, xPercent, yPercent } from "./time-series-scale.ts";
import type { Domain } from "./time-series-scale.ts";
import { place, seriesFill } from "./time-series.styles.ts";

export type TimeSeriesCursorProps = {
  label: string;
  times: readonly number[];
  series: readonly { label: string; values: readonly (number | null)[] }[];
  domain: Domain;
  format: Intl.NumberFormatOptions | undefined;
  locale: string | undefined;
  timeZone: string | undefined;
};

// The readout sits in the half of the plot that the crosshair is not in.
const MIDDLE = 50;

const isRtl = (element: Element): boolean => getComputedStyle(element).direction === "rtl";

// The state lives here, so a hover or a key press renders this island and not the drawing next to it.
function useCursor(times: readonly number[]) {
  const [index, setIndex] = useState<number | null>(null);
  const lastIndex = times.length - 1;
  const pointerMove = (event: PointerEvent<HTMLElement>): void => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const [first] = times;
    const last = times.at(-1);
    if (first === undefined || last === undefined || width === 0) {
      return;
    }
    const along = isRtl(event.currentTarget) ? left + width - event.clientX : event.clientX - left;
    setIndex(nearestIndex(times, first + (along / width) * (last - first)));
  };
  const keyDown = (event: KeyboardEvent<HTMLElement>): void => {
    const sign = isRtl(event.currentTarget) ? -1 : 1;
    const at = index ?? lastIndex;
    const targets = new Map([
      ["ArrowRight", at + sign],
      ["ArrowLeft", at - sign],
      ["Home", 0],
      ["End", lastIndex],
    ]);
    const target = targets.get(event.key);
    if (target !== undefined) {
      event.preventDefault();
      setIndex(Math.min(Math.max(target, 0), lastIndex));
    }
  };
  return {
    index,
    pointerMove,
    keyDown,
    focusLast: () => {
      setIndex((current) => current ?? lastIndex);
    },
    hide: () => {
      setIndex(null);
    },
    // The pointer leaving keeps the point while the keyboard holds focus, so the next arrow steps from it.
    leave: (event: PointerEvent<HTMLElement>) => {
      if (event.currentTarget.ownerDocument.activeElement !== event.currentTarget) {
        setIndex(null);
      }
    },
  };
}

type Row = { label: string; position: number; value: number; text: string };

/** The point at `index`: its time, its place across the plot and the series that have a value there. */
function useReading(props: TimeSeriesCursorProps, index: number | null) {
  const { times, series, format, locale, timeZone } = props;
  const numbers = useMemo(() => new Intl.NumberFormat(locale, format), [locale, format]);
  const dates = useMemo(
    () => new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "medium", timeZone }),
    [locale, timeZone],
  );
  const time = index === null ? undefined : times[index];
  if (index === null || time === undefined) {
    return null;
  }
  const rows = series.flatMap(({ label, values }, position): Row[] => {
    const value = values[index];
    return isValue(value) ? [{ label, position, value, text: `${label}: ${numbers.format(value)}` }] : [];
  });
  const x = xPercent(time, times[0] ?? 0, times.at(-1) ?? 0);
  const when = dates.format(time);
  return { x, rows, when, text: [when, ...rows.map(({ text }) => text)].join(", ") };
}

/** The hover and keyboard layer over the drawing: a crosshair, a dot on each line and a readout for one point. */
export function TimeSeriesCursor(props: TimeSeriesCursorProps): ReactElement {
  const { index, pointerMove, keyDown, focusLast, hide, leave } = useCursor(props.times);
  const reading = useReading(props, index);
  return (
    <div
      data-slot="time-series-cursor"
      // A slider over the points in time: arrow keys, Home and End step, the value text is the readout.
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an <input type="range"> cannot hold the crosshair and readout
      role="slider"
      tabIndex={0}
      aria-label={props.label}
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={Math.max(props.times.length - 1, 0)}
      aria-valuenow={index ?? Math.max(props.times.length - 1, 0)}
      aria-valuetext={reading?.text}
      className="absolute inset-0 touch-pan-y rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onPointerMove={pointerMove}
      onPointerLeave={leave}
      onKeyDown={keyDown}
      onFocus={focusLast}
      onBlur={hide}
    >
      {reading === null ? null : (
        <>
          <span
            aria-hidden="true"
            data-slot="time-series-crosshair"
            className="pointer-events-none absolute inset-y-0 w-px bg-foreground"
            style={place(reading.x)}
          />
          {reading.rows.map(({ position, value }) => (
            <span
              key={position}
              aria-hidden="true"
              data-slot="time-series-dot"
              className={cn(
                "pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-background rtl:translate-x-1/2",
                seriesFill(position),
              )}
              style={place(reading.x, yPercent(value, props.domain))}
            />
          ))}
          <output
            data-slot="time-series-readout"
            className={cn(
              "pointer-events-none absolute top-0 z-10 grid rounded-md border border-border bg-background px-2 py-1 text-foreground tabular-nums",
              reading.x > MIDDLE ? "start-0" : "end-0",
            )}
          >
            <span className="text-muted-foreground">{reading.when}</span>
            {reading.rows.map(({ position, text }) => (
              <span key={position}>{text}</span>
            ))}
          </output>
        </>
      )}
    </div>
  );
}
