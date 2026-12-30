import { AppShell, AppShellHeader, AppShellMain, AppShellNav, AppShellNavItem, Icon } from "@omega24/polymorph";
import type { IconName } from "@omega24/polymorph";
import type { ReactElement } from "react";

import { useRoute } from "./routes.ts";
import type { Route } from "./routes.ts";
import { SCREENS } from "./screens/index.ts";
import { ThemePanel } from "./theme-panel.tsx";

const NAV: readonly { route: Route; label: string; icon: IconName }[] = [
  { route: "dashboard", label: "Dashboard", icon: "panel-left" },
  { route: "board", label: "Board", icon: "check" },
  { route: "inbox", label: "Inbox", icon: "menu" },
  { route: "settings", label: "Settings", icon: "more-horizontal" },
  { route: "landing", label: "Landing", icon: "external-link" },
];

type AppProps = {
  /** Show this screen instead of following the URL hash (Storybook). */
  readonly route?: Route;
  /** Skip simulated loading states (tests). */
  readonly instant?: boolean;
};

export function App({ route: forced, instant = false }: AppProps): ReactElement {
  const hashRoute = useRoute();
  const route = forced ?? hashRoute;
  const screen = SCREENS[route];
  return (
    <AppShell>
      <AppShellHeader>
        <h1 className="flex-1 text-lg">{screen.title}</h1>
        <ThemePanel />
      </AppShellHeader>
      <AppShellNav>
        {NAV.map((item) => (
          <AppShellNavItem
            key={item.route}
            href={`#${item.route}`}
            icon={<Icon name={item.icon} />}
            active={item.route === route}
          >
            {item.label}
          </AppShellNavItem>
        ))}
      </AppShellNav>
      <AppShellMain className="p-4">{screen.render({ instant })}</AppShellMain>
    </AppShell>
  );
}
