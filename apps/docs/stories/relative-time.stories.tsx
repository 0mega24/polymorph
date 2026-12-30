import { PolymorphProvider } from "@omega24/polymorph";
import { RelativeTime } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/RelativeTime",
  component: RelativeTime,
  args: { date: "2026-12-12T09:00Z", now: "2026-12-12T09:03Z", locale: "en" },
} satisfies Meta<typeof RelativeTime>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Future: Story = { args: { date: "2026-12-12T11:00Z" } };

const units = [
  "2026-12-12T08:59:30Z",
  "2026-12-12T08:55Z",
  "2026-12-12T04:00Z",
  "2026-12-11T09:00Z",
  "2026-12-09T09:00Z",
  "2026-11-21T09:00Z",
  "2026-09-12T09:00Z",
  "2023-12-12T09:00Z",
];

export const Units: Story = {
  render: (args) => (
    <ul className="grid gap-1">
      {units.map((date) => (
        <li key={date}>
          <RelativeTime {...args} date={date} now="2026-12-12T09:00Z" />
        </li>
      ))}
    </ul>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <p className="max-w-48">
      Last synced <RelativeTime {...args} /> from the main office server while the nightly backup was still running.
    </p>
  ),
};

export const RightToLeft: Story = {
  args: { locale: "ar" },
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <RelativeTime {...args} />
      </div>
    </PolymorphProvider>
  ),
};
