"use client";

import { useId } from "react";
import type { ReactElement } from "react";

import { chevronLeftGlyph } from "../../icons/builtin/chevron-left.tsx";
import { chevronRightGlyph } from "../../icons/builtin/chevron-right.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { dateFormats, isSameMonth, monthGrid, parseIso, weekdayNames } from "../../lib/date.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { dayAttributes, domProps } from "./calendar-logic.ts";
import { calendarClasses } from "./calendar.styles.ts";
import type { CalendarProps } from "./calendar.types.ts";
import { useCalendar } from "./use-calendar.ts";

type State = ReturnType<typeof useCalendar>;
type Formats = ReturnType<typeof dateFormats>;

function Day({ iso, state, formats }: { iso: string; state: State; formats: Formats }): ReactElement {
  const marks = state.marks(iso);
  const today = iso === state.today;
  const disabled = state.isDisabled(iso);
  return (
    <td aria-selected={marks.chosen || undefined} className={calendarClasses.cell}>
      <button
        type="button"
        data-slot="calendar-day"
        className={cn(calendarClasses.day)}
        aria-label={formats.day.format(parseIso(iso))}
        aria-current={today ? "date" : undefined}
        aria-disabled={disabled || undefined}
        {...dayAttributes({ marks, today, disabled })}
        tabIndex={iso === state.focused ? 0 : -1}
        onClick={() => {
          state.pick(iso);
        }}
        onMouseEnter={() => {
          state.showPreview(iso);
        }}
        onFocus={() => {
          state.showPreview(iso);
        }}
      >
        {formats.number.format(parseIso(iso))}
      </button>
    </td>
  );
}

type NavProps = { label: string; disabled: boolean; onClick: () => void; name: "chevron-left" | "chevron-right" };

function Nav({ label, disabled, onClick, name }: NavProps): ReactElement {
  return (
    <button
      type="button"
      data-slot="calendar-nav"
      className={cn(calendarClasses.nav)}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <ContextGlyph name={name} className="rtl:rotate-180">
        {name === "chevron-left" ? chevronLeftGlyph : chevronRightGlyph}
      </ContextGlyph>
    </button>
  );
}

type PartProps = { state: State; formats: Formats; locale: string | undefined };

function Grid({ state, formats, locale, captionId }: PartProps & { captionId: string }): ReactElement {
  return (
    <table
      ref={state.gridRef}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role -- APG date picker grid
      role="grid"
      data-slot="calendar-grid"
      aria-labelledby={captionId}
      className={calendarClasses.grid}
      onKeyDown={state.handleKeyDown}
    >
      <thead>
        <tr>
          {weekdayNames(locale, state.weekStartsOn).map(({ short, long }) => (
            <th key={long} scope="col" abbr={long} className={calendarClasses.weekday}>
              {short}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {monthGrid(state.focused, state.weekStartsOn).map((week) => (
          <tr key={week[0]}>
            {week.map((iso) =>
              isSameMonth(iso, state.focused) ? (
                <Day key={iso} iso={iso} state={state} formats={formats} />
              ) : (
                // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- a day of another month: an empty cell
                <td key={iso} />
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Header({ state, formats, labels, captionId }: Omit<PartProps, "locale"> & CaptionProps): ReactElement {
  return (
    <div data-slot="calendar-header" className={calendarClasses.header}>
      <Nav
        label={labels.previousMonth}
        disabled={state.prevDisabled}
        onClick={() => {
          state.goMonth(-1);
        }}
        name="chevron-left"
      />
      <div data-slot="calendar-caption" id={captionId} aria-live="polite" className={calendarClasses.caption}>
        {formats.caption.format(parseIso(state.focused))}
      </div>
      <Nav
        label={labels.nextMonth}
        disabled={state.nextDisabled}
        onClick={() => {
          state.goMonth(1);
        }}
        name="chevron-right"
      />
    </div>
  );
}

type CaptionProps = { labels: CalendarProps["labels"]; captionId: string };

/**
 * A month grid to pick one day or a range (APG date picker grid). Dates are `YYYY-MM-DD` strings. Without a
 * `value` or `defaultValue`, the shown month comes from the clock: on the server, pass one of them so both sides
 * render the same month. `labels` is required because the library has no text of its own.
 */
export function Calendar(ownProps: CalendarProps): ReactElement {
  const props = useDefaults("Calendar", ownProps);
  const state = useCalendar(props);
  const captionId = useId();
  const formats = dateFormats(props.locale);
  return (
    <div {...domProps(props)} data-slot="calendar" className={cn(calendarClasses.root, props.className)}>
      <Header state={state} formats={formats} labels={props.labels} captionId={captionId} />
      <Grid state={state} formats={formats} locale={props.locale} captionId={captionId} />
    </div>
  );
}
