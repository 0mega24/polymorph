import {
  Kbd,
  StatusBar,
  StatusBarChip,
  StatusBarHints,
  StatusBarTab,
  StatusBarTabs,
  ThemeScope,
} from "@omega24/polymorph";
import { DEFAULT_CONFIG, encode } from "@omega24/polymorph/preset";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";

import { PANES } from "./terminal/data.ts";
import { ActivityPane, KeysPane, LogPane, SessionsPane } from "./terminal/panes.tsx";
import { focusPane, useTerminalKeys } from "./terminal/use-terminal-keys.ts";

// This story ignores the toolbar preset on purpose: the terminal look is the point. The preset has no field for
// a monospace body font, so `font-mono` is set on the root (a gap).
const TERMINAL = encode({
  ...DEFAULT_CONFIG,
  radius: 0,
  scheme: "dark",
  density: "compact",
  shadow: "none",
  fontMono: "jetbrains-mono",
});

function Terminal(): ReactElement {
  const [active, setActive] = useState(0);
  const main = useRef<HTMLElement>(null);
  // Keys reach the page handler only from inside <main>, so a terminal takes focus when it opens.
  useEffect(() => {
    main.current?.focus();
  }, []);

  const select = (index: number) => {
    setActive(index);
    focusPane(index);
  };

  const onKeyDown = useTerminalKeys(select);

  const state = (index: number) => ({ index, active: active === index, onActivate: setActive });
  return (
    <div className="flex min-h-dvh flex-col font-mono">
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the keys belong to the whole terminal */}
      <main
        ref={main}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className="grid flex-1 grid-cols-1 content-start gap-2 p-2 outline-none md:grid-cols-2"
      >
        <SessionsPane {...state(0)} />
        <LogPane {...state(1)} />
        <ActivityPane {...state(2)} />
        <KeysPane {...state(3)} />
      </main>
      <StatusBar>
        <StatusBarChip>polymorph</StatusBarChip>
        <StatusBarTabs aria-label="Panes">
          {PANES.map((name, index) => (
            <StatusBarTab
              key={name}
              href={`#pane-${index + 1}`}
              current={active === index}
              // gap: the tab has no 44px touch height of its own
              className="flex items-center pointer-coarse:min-h-11"
              onClick={(event) => {
                event.preventDefault();
                select(index);
              }}
            >
              {index + 1}:{name}
            </StatusBarTab>
          ))}
        </StatusBarTabs>
        <StatusBarHints>
          <Kbd>Ctrl-b</Kbd> <Kbd>1-4</Kbd> pane <Kbd>j</Kbd> <Kbd>k</Kbd> row
        </StatusBarHints>
      </StatusBar>
    </div>
  );
}

function TerminalPage(): ReactElement {
  return (
    <ThemeScope preset={TERMINAL} className="dark -m-4 bg-background text-foreground">
      <Terminal />
    </ThemeScope>
  );
}

const meta = {
  title: "Demo/Terminal",
  component: TerminalPage,
  tags: ["page"],
} satisfies Meta<typeof TerminalPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Page: Story = {};
