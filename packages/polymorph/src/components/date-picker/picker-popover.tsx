"use client";

import { useRef } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { calendarGlyph } from "../../icons/builtin/calendar.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { Button } from "../button/button.tsx";
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover.tsx";

export type PickerContainerProps = {
  /** Where the popover is portalled; defaults to `document.body`. Use it to keep a scoped theme. */
  container?: HTMLElement | null;
};

export type PickerPopoverProps = Omit<ComponentProps<"button">, "children"> &
  PickerContainerProps & {
    kind: "date-picker" | "date-range-picker";
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** The trigger text: the placeholder or the formatted value. */
    text: string;
    /** True when there is no value: the text is muted. */
    empty: boolean;
    /** The Calendar. */
    children: ReactNode;
  };

/** The trigger and the popover that the date pickers share. */
export function PickerPopover({
  kind,
  open,
  onOpenChange,
  text,
  empty,
  className,
  container = null,
  children,
  ...trigger
}: PickerPopoverProps): ReactElement {
  const content = useRef<HTMLDivElement>(null);
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-slot={kind}
          className={cn("w-full justify-start text-start font-normal", empty && "text-muted-foreground", className)}
          {...trigger}
        >
          <ContextGlyph name="calendar">{calendarGlyph}</ContextGlyph>
          {text}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        ref={content}
        container={container}
        data-slot={`${kind}-content`}
        className="w-auto p-2"
        // The APG date picker dialog starts on the day, not on the previous-month button.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          content.current?.querySelector<HTMLElement>('[data-slot="calendar-day"][tabindex="0"]')?.focus();
        }}
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
