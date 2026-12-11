import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

const DAYS_PER_WEEK = 7;
const ROWS = Array.from({ length: DAYS_PER_WEEK }, (_, row) => row);

export type HeatmapDay = {
  // oxlint-disable-next-line no-magic-numbers -- the five levels
  level: 0 | 1 | 2 | 3 | 4;
  /** The cell's accessible text, written by the app (e.g. "3 contributions on 11 Dec"). */
  label: string;
};

export type HeatmapCalendarProps = Omit<ComponentProps<"div">, "children"> & {
  /** The table caption, read by screen readers only. */
  label: string;
  /** One array for each week (a column of up to 7 days). `null` is an empty cell. */
  weeks: readonly (readonly (HeatmapDay | null)[])[];
  /** A line under the grid. */
  total?: ReactNode;
};

function Cell({ day }: { day: HeatmapDay | null | undefined }): ReactElement {
  return (
    <td
      data-level={day?.level}
      title={day?.label}
      className="size-(--heatmap-cell) rounded-[2px] p-0 data-[level=0]:bg-muted data-[level=1]:bg-primary/25 data-[level=2]:bg-primary/50 data-[level=3]:bg-primary/75 data-[level=4]:bg-primary"
    >
      {day === undefined || day === null ? null : <span className="sr-only">{day.label}</span>}
    </td>
  );
}

/** Weeks by days of levels 0-4. Cell size and gap come from `--heatmap-cell` and `--heatmap-gap` (set them with a class). */
export function HeatmapCalendar(ownProps: HeatmapCalendarProps): ReactElement {
  const { className, label, weeks, total, ...props } = getDefaults("HeatmapCalendar", ownProps);
  return (
    <div data-slot="heatmap-calendar" className={cn("[--heatmap-cell:10px] [--heatmap-gap:2px]", className)} {...props}>
      <div className="overflow-x-auto">
        <table data-slot="heatmap-calendar-grid" className="border-separate [border-spacing:var(--heatmap-gap)]">
          <caption className="sr-only">{label}</caption>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row}>
                {weeks.map((week, col) => (
                  // oxlint-disable-next-line react/no-array-index-key -- a cell has no identity but its place
                  <Cell key={col} day={week[row]} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total === undefined ? null : (
        <p data-slot="heatmap-calendar-total" className="mt-2 text-xs text-muted-foreground">
          {total}
        </p>
      )}
    </div>
  );
}
