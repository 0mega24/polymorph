import { Button, Field, FieldGroup, FieldLabel, Input } from "@omega24/polymorph";
import type { DateRange } from "@omega24/polymorph";
import { DatePicker, DateRangePicker, MonthView, MonthViewEvent } from "@omega24/polymorph/dates";
import type { MonthViewEventProps } from "@omega24/polymorph/dates";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "../in-story.tsx";
import { BlockCard } from "./shared.tsx";

type CalendarEvent = { id: string; date: string; title: string; variant: MonthViewEventProps["variant"] };

// Fixed in March 2025, so the block looks the same every day.
const MONTH = "2025-03";
const MIN = "2025-03-01";
const MAX = "2025-03-31";
const LOCALE = "en-US";
const LABELS = { previousMonth: "Previous month", nextMonth: "Next month" };
const FIRST_EVENTS: CalendarEvent[] = [
  { id: "1", date: "2025-03-04", title: "Planning", variant: "default" },
  { id: "2", date: "2025-03-04", title: "Standup", variant: "secondary" },
  { id: "3", date: "2025-03-04", title: "Review", variant: "outline" },
  { id: "4", date: "2025-03-11", title: "Design sync", variant: "secondary" },
  { id: "5", date: "2025-03-18", title: "Launch", variant: "destructive" },
  { id: "6", date: "2025-03-18", title: "Retro", variant: "outline" },
  { id: "7", date: "2025-03-18", title: "Demo", variant: "default" },
  { id: "8", date: "2025-03-25", title: "Offsite", variant: "default" },
];

type AddEventFormProps = { container: HTMLElement; onAdd: (title: string, date: string) => void };

function AddEventForm({ container, onAdd }: AddEventFormProps): ReactElement {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onAdd(title, date);
        setTitle("");
        setDate("");
      }}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="calendar-title">Title</FieldLabel>
          <Input
            id="calendar-title"
            required
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
            }}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="calendar-date">Date</FieldLabel>
          <DatePicker
            id="calendar-date"
            container={container}
            placeholder="Pick a date"
            locale={LOCALE}
            labels={LABELS}
            min={MIN}
            max={MAX}
            value={date}
            onValueChange={setDate}
          />
        </Field>
        <Button type="submit" disabled={date === ""}>
          Add event
        </Button>
      </FieldGroup>
    </form>
  );
}

type RangeFilterProps = {
  container: HTMLElement;
  range: DateRange | null;
  onChange: (range: DateRange | null) => void;
};

function RangeFilter({ container, range, onChange }: RangeFilterProps): ReactElement {
  return (
    <div className="flex items-end gap-2">
      <Field>
        <FieldLabel htmlFor="calendar-range">Show</FieldLabel>
        <DateRangePicker
          id="calendar-range"
          container={container}
          placeholder="All of March"
          locale={LOCALE}
          labels={LABELS}
          min={MIN}
          max={MAX}
          value={range ?? undefined}
          onValueChange={onChange}
        />
      </Field>
      <Button
        variant="ghost"
        onClick={() => {
          onChange(null);
        }}
      >
        Clear
      </Button>
    </div>
  );
}

function CalendarParts({ container }: { container: HTMLElement }): ReactElement {
  const [events, setEvents] = useState(FIRST_EVENTS);
  const [range, setRange] = useState<DateRange | null>(null);
  const [expanded, setExpanded] = useState(false);
  const add = (title: string, date: string): void => {
    setEvents([...events, { id: `new-${events.length}`, date, title, variant: "default" }]);
  };
  const shown = range === null ? events : events.filter((item) => item.date >= range.start && item.date <= range.end);
  return (
    <div className="grid gap-4">
      <RangeFilter container={container} range={range} onChange={setRange} />
      <MonthView
        month={MONTH}
        label="Events in March 2025"
        locale={LOCALE}
        maxEvents={expanded ? undefined : 2}
        renderMore={(_date, hidden) => (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setExpanded(true);
            }}
          >
            +{hidden} more
          </Button>
        )}
      >
        {shown.map((event) => (
          <MonthViewEvent key={event.id} date={event.date} variant={event.variant} href={`#event-${event.id}`}>
            {event.title}
          </MonthViewEvent>
        ))}
      </MonthView>
      <AddEventForm container={container} onAdd={add} />
    </div>
  );
}

export function CalendarBlock(): ReactElement {
  return (
    <BlockCard title="Calendar" description="Filter a month by a range and add events to it.">
      <InStory>{(container) => <CalendarParts container={container} />}</InStory>
    </BlockCard>
  );
}
