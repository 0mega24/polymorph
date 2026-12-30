import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle, Kbd, useRovingFocus } from "@omega24/polymorph";
import { HeatmapCalendar } from "@omega24/polymorph/charts";
import { Pane } from "@omega24/polymorph/workspace";
import type { ComponentProps, ReactElement } from "react";

import { LOG, PANES, SESSIONS, WEEKS } from "./data.ts";

/** What every pane gets from the page: its number, whether it is active, and the focus handler. */
export type PaneState = { index: number; active: boolean; onActivate: (index: number) => void };

type Shared = Pick<ComponentProps<typeof Pane>, "id" | "title" | "active" | "tabIndex" | "onFocus">;

const shared = ({ index, active, onActivate }: PaneState): Shared => ({
  id: `pane-${index + 1}`,
  title: `${index + 1}:${PANES[index]}`,
  active,
  tabIndex: -1,
  onFocus: () => {
    onActivate(index);
  },
});

export function SessionsPane(state: PaneState): ReactElement {
  const { group, item } = useRovingFocus();
  return (
    <Pane {...shared(state)}>
      <ItemGroup {...group}>
        {SESSIONS.map((session) => (
          <Item key={session.name} size="xs" {...item(session.name)}>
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
  const { group, item } = useRovingFocus();
  return (
    <Pane {...shared(state)}>
      <div {...group}>
        {LOG.map((line) => (
          <div
            key={line}
            className="min-h-6 px-2 focus-visible:bg-accent focus-visible:outline-none pointer-coarse:min-h-11"
            {...item(line)}
          >
            {line}
          </div>
        ))}
      </div>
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
  ["j / k, arrows", "next / previous row"],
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
