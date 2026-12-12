import {
  HeatmapCalendar,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
  Kbd,
  Pane,
} from "@omega24/polymorph";
import type { ComponentProps, ReactElement } from "react";

import { LOG, PANES, SESSIONS, WEEKS } from "./data.ts";
import { useRovingRows } from "./use-roving-rows.ts";

/** What every pane gets from the page: its number, whether it is active, and the focus handler. */
export type PaneState = { index: number; active: boolean; onActivate: (index: number) => void };

type Shared = Pick<ComponentProps<typeof Pane>, "id" | "title" | "active" | "tabIndex" | "onFocus" | "className">;

const shared = ({ index, active, onActivate }: PaneState): Shared => ({
  id: `pane-${index + 1}`,
  title: `${index + 1}:${PANES[index]}`,
  active,
  tabIndex: -1,
  onFocus: () => {
    onActivate(index);
  },
  className: "min-w-0 outline-none focus-visible:ring-1 focus-visible:ring-ring",
});

export function SessionsPane(state: PaneState): ReactElement {
  const row = useRovingRows();
  return (
    <Pane {...shared(state)}>
      <ItemGroup>
        {SESSIONS.map((session, index) => (
          <Item key={session.name} size="sm" className="px-2 py-1 focus-visible:bg-accent" {...row(index)}>
            <ItemContent>
              <ItemTitle>{session.name}</ItemTitle>
              <ItemDescription>{session.note}</ItemDescription>
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </Pane>
  );
}

export function LogPane(state: PaneState): ReactElement {
  const row = useRovingRows();
  return (
    <Pane {...shared(state)}>
      {LOG.map((line, index) => (
        <div
          key={line}
          className="min-h-6 px-2 focus-visible:bg-accent focus-visible:outline-none pointer-coarse:min-h-11"
          {...row(index)}
        >
          {line}
        </div>
      ))}
    </Pane>
  );
}

export function ActivityPane(state: PaneState): ReactElement {
  return (
    <Pane {...shared(state)}>
      <HeatmapCalendar label="Commits, last 26 weeks" weeks={WEEKS} total="412 commits" />
    </Pane>
  );
}

const KEYS = [
  ["Ctrl-b 1-4", "go to a pane"],
  ["j / k", "next / previous row"],
  ["Tab", "next control"],
] as const;

export function KeysPane(state: PaneState): ReactElement {
  return (
    <Pane {...shared(state)}>
      <dl className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1">
        {KEYS.map(([keys, what]) => (
          <div key={keys} className="contents">
            <dt>
              <Kbd alwaysShow>{keys}</Kbd>
            </dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
    </Pane>
  );
}
