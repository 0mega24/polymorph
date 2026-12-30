import { PolymorphProvider, Skeleton, Stat } from "@omega24/polymorph";
import { Freshness } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const NOW = "2026-12-12T09:00:00Z";
const ago = (seconds: number): string => new Date(Date.parse(NOW) - seconds * 1000).toISOString();

const meta = {
  title: "Components/Freshness",
  component: Freshness,
  args: { updatedAt: ago(4), now: NOW, locale: "en" },
} satisfies Meta<typeof Freshness>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { connection: "open" } };
export const Polled: Story = {};
export const Stale: Story = { args: { connection: "open", updatedAt: ago(180) } };
export const Reconnecting: Story = { args: { connection: "reconnecting", updatedAt: ago(20) } };

export const InAHeader: Story = {
  args: { connection: "open", updatedAt: ago(180) },
  render: (args) => (
    <section className="grid max-w-sm gap-3">
      <header className="flex items-baseline justify-between gap-4 text-sm">
        <h2 className="font-medium">Active users</h2>
        <Freshness {...args} />
      </header>
      <Skeleton variant="stale">
        <Stat value="1,284" label="Online now" />
      </Skeleton>
    </section>
  ),
};

// No `now`: the real clock runs, so the age moves on by itself.
export const Ticking: Story = {
  render: ({ now: _now, ...args }) => <Freshness {...args} updatedAt={new Date().toISOString()} />,
};

export const LongContent: Story = {
  args: {
    labels: {
      live: "Connected and receiving updates",
      updated: "Updated from the main office server",
      stale: "Stale: the last update is too old",
      reconnecting: "Reconnecting to the update stream…",
    },
  },
  render: (args) => (
    <div className="max-w-48">
      <Freshness {...args} />
    </div>
  ),
};

export const RightToLeft: Story = {
  args: {
    locale: "ar",
    labels: { live: "مباشر", updated: "تم التحديث", stale: "قديم", reconnecting: "إعادة الاتصال…" },
  },
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Freshness {...args} />
      </div>
    </PolymorphProvider>
  ),
};
