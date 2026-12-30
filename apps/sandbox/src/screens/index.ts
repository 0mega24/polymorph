import { createElement } from "react";
import type { ReactNode } from "react";

import type { Route } from "../routes.ts";
import { Board } from "./board/board.tsx";
import { Dashboard } from "./dashboard/dashboard.tsx";
import { Inbox } from "./inbox/inbox.tsx";
import { Landing } from "./landing/landing.tsx";
import { Settings } from "./settings/settings.tsx";

/** `instant` skips simulated loading (used by tests). */
type RenderOptions = { readonly instant: boolean };
export type Screen = { readonly title: string; readonly render: (options: RenderOptions) => ReactNode };

export const SCREENS: Readonly<Record<Route, Screen>> = {
  dashboard: {
    title: "Dashboard",
    render: ({ instant }) => createElement(Dashboard, { loadingDelay: instant ? 0 : 600 }),
  },
  board: { title: "Board", render: () => createElement(Board) },
  inbox: { title: "Inbox", render: () => createElement(Inbox) },
  settings: { title: "Settings", render: () => createElement(Settings) },
  landing: { title: "Atlas", render: () => createElement(Landing) },
};
