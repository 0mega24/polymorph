import { Meter, PolymorphProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Meter",
  component: Meter,
  args: { value: 40, max: 100, "aria-label": "Storage" },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

const limits = { max: 100, low: 50, high: 80, optimum: 0 };

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <div className="grid gap-3">
      <Meter {...limits} value={30} aria-label="Low use" />
      <Meter {...limits} value={70} aria-label="Near the limit" />
      <Meter {...limits} value={95} aria-label="Over the limit" />
    </div>
  ),
};

export const UsageRow: Story = {
  render: () => (
    <div className="grid gap-2">
      <div className="flex justify-between text-sm">
        <span id="storage-label">Storage</span>
        <span>7.2 of 10 GB</span>
      </div>
      <Meter
        {...limits}
        value={72}
        aria-label={undefined}
        aria-labelledby="storage-label"
        aria-valuetext="7.2 of 10 GB"
      />
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Meter {...args} aria-label="التخزين" value={60} />
      </div>
    </PolymorphProvider>
  ),
};

export const Trend: Story = {
  render: () => (
    <div className="grid gap-2">
      <div className="flex justify-between gap-2 text-sm">
        <span id="trend-label">Disk</span>
        <span className="text-muted-foreground tabular-nums">full in ~5 weeks</span>
      </div>
      <Meter
        {...limits}
        value={64}
        aria-label={undefined}
        aria-labelledby="trend-label"
        aria-valuetext="64%, full in ~5 weeks"
      />
    </div>
  ),
};

// The percentage is text too: the fill colour is never the only signal.
export const Thresholds: Story = {
  render: () => (
    <div className="grid gap-3">
      {[40, 82, 97].map((value) => (
        <div key={value} className="grid gap-1">
          <span className="text-sm tabular-nums">Disk {value}%</span>
          <Meter low={75} high={90} optimum={0} max={100} value={value} aria-label={`Disk ${value}%`} />
        </div>
      ))}
    </div>
  ),
};
