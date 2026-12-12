"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent, RefObject } from "react";

import { addDays, addMonths, startOfMonth, todayIso } from "../../lib/date.ts";
import type { DateRange, WeekStart } from "../../lib/date.ts";
import { clampDay, dayMarks, isOutside, moveTarget, toRange } from "./calendar-logic.ts";
import type { Marks } from "./calendar-logic.ts";
import type { CalendarProps } from "./calendar.types.ts";

// Nothing to subscribe to: the day only matters on the client, at the first render.
// oxlint-disable-next-line no-empty-function -- the store never notifies
const noopSubscribe = (): (() => void) => () => {};
const serverToday = (): null => null;

// The selection, the first pick of a range and the day under the pointer.
function useSelection(props: CalendarProps, isDisabled: (iso: string) => boolean) {
  const [own, setOwn] = useState(() => toRange(props.defaultValue));
  const [anchor, setAnchor] = useState<string>();
  const [preview, setPreview] = useState<string>();
  const selection = props.value === undefined ? own : toRange(props.value);
  const pick = (iso: string): void => {
    if (isDisabled(iso)) {
      return;
    }
    if (props.mode === "single") {
      setOwn({ start: iso, end: iso });
      props.onValueChange?.(iso);
    } else if (anchor === undefined) {
      setAnchor(iso);
    } else {
      const next: DateRange = anchor < iso ? { start: anchor, end: iso } : { start: iso, end: anchor };
      setOwn(next);
      setAnchor(undefined);
      setPreview(undefined);
      props.onValueChange?.(next);
    }
  };
  const marks = (iso: string): Marks => dayMarks(iso, { mode: props.mode, selection, anchor, preview });
  const showPreview = (iso: string): void => {
    if (anchor !== undefined) {
      setPreview(iso);
    }
  };
  return { selection, pick, marks, showPreview };
}

/** The state of a Calendar: the focused day (the shown month follows it), the selection, and the grid keys. */
export function useCalendar(props: CalendarProps): {
  weekStartsOn: WeekStart;
  focused: string;
  today: string | null;
  gridRef: RefObject<HTMLTableElement | null>;
  isDisabled: (iso: string) => boolean;
  marks: (iso: string) => Marks;
  pick: (iso: string) => void;
  showPreview: (iso: string) => void;
  handleKeyDown: (event: KeyboardEvent<HTMLTableElement>) => void;
  goMonth: (count: number) => void;
  prevDisabled: boolean;
  nextDisabled: boolean;
} {
  const weekStartsOn = props.weekStartsOn ?? 0;
  const isDisabled = (iso: string): boolean => isOutside(iso, props);
  const { selection, pick, marks, showPreview } = useSelection(props, isDisabled);
  const [focused, setFocused] = useState(() => selection?.start ?? clampDay(todayIso(), props));
  const gridRef = useRef<HTMLTableElement>(null);
  // The day a key moved to; it takes DOM focus once the grid shows it.
  const keyTarget = useRef<string | null>(null);
  // No today mark in the server HTML: the server's time zone can differ from the client's.
  const today = useSyncExternalStore(noopSubscribe, todayIso, serverToday);

  // Only after a key: focus must not jump on mount or when a button changes the month.
  useEffect(() => {
    if (keyTarget.current === focused) {
      keyTarget.current = null;
      gridRef.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    }
  }, [focused]);

  const handleKeyDown = (event: KeyboardEvent<HTMLTableElement>): void => {
    const dir = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
    const target = moveTarget(event.key, { iso: focused, weekStartsOn, shift: event.shiftKey, dir });
    if (target !== undefined && target !== focused) {
      event.preventDefault();
      keyTarget.current = target;
      setFocused(target);
    }
  };
  const firstOfMonth = startOfMonth(focused);
  return {
    weekStartsOn,
    focused,
    today,
    gridRef,
    isDisabled,
    marks,
    pick: (iso) => {
      setFocused(iso);
      pick(iso);
    },
    showPreview,
    handleKeyDown,
    goMonth: (count) => {
      setFocused(addMonths(focused, count));
    },
    prevDisabled: props.min !== undefined && addDays(firstOfMonth, -1) < props.min,
    nextDisabled: props.max !== undefined && addMonths(firstOfMonth, 1) > props.max,
  };
}
