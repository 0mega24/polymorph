import { Stat } from "@omega24/polymorph";
import { Sparkline } from "@omega24/polymorph/charts";
import { RelativeTime } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";

// A wallboard: display mode scales every rem size, so the page reads from 3 m.
const meta = {
  title: "Examples/Display mode",
  decorators: [
    (Story, { name }) => {
      useEffect(() => {
        const root = document.documentElement;
        const night = name === "Night";
        root.dataset["display"] = night ? "night" : "";
        return () => {
          delete root.dataset["display"];
        };
      }, [name]);
      return <Story />;
    },
  ],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Wallboard({ night = false }) {
  return (
    <main className={`${night ? "dark " : ""}grid gap-8 bg-background p-8 text-foreground`}>
      <header className="grid pixel-shift gap-2">
        {/* text-9xl (8rem) on the wall; 20vw keeps it inside a phone. */}
        <p className="text-[min(8rem,20vw)] leading-none font-semibold tabular-nums">09:41</p>
        <p className="text-muted-foreground">Build status, Monday 12 December</p>
      </header>
      <section className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-8">
        <Stat size="lg" value="98%" label="builds passing" trend="+2%" />
        <Stat size="lg" value="412" label="deploys this week" />
        <Stat size="lg" value="3m" label="median queue time" />
      </section>
      <section>
        <Sparkline points={[12, 14, 11, 18, 22, 19, 27, 31]} label="Builds per hour" />
      </section>
      <p className="text-muted-foreground">
        Updated <RelativeTime date="2026-12-12T09:00Z" now="2026-12-12T09:03Z" locale="en" />
      </p>
    </main>
  );
}

export const Default: Story = { render: () => <Wallboard /> };
export const Night: Story = { render: () => <Wallboard night /> };
