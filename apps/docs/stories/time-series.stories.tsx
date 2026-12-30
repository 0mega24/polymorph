import { TimeSeries } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

// Fixed data: the same chart on every run, so the visual baselines hold.
const END = Date.UTC(2026, 11, 12, 9, 0);
const HOUR = 3_600_000;
const POINTS = 240;
const times = Array.from({ length: POINTS }, (_, index) => END - HOUR + (index * HOUR) / (POINTS - 1));
const sine = (index: number, period: number): number => Math.sin((index * 2 * Math.PI) / period);

const cpu = Array.from({ length: POINTS }, (_, index) => 0.45 + 0.2 * sine(index, 60) + (index / POINTS) * 0.2);
const networkIn = Array.from({ length: POINTS }, (_, index) => 40 + 25 * sine(index, 80));
const networkOut = Array.from({ length: POINTS }, (_, index) => 12 + 6 * sine(index, 50) + index / 20);

const meta = {
  title: "Components/TimeSeries",
  component: TimeSeries,
  args: {
    label: "CPU usage over the last hour",
    times,
    series: [{ label: "CPU", values: cpu }],
    domain: [0, 1],
    format: { style: "percent" },
    locale: "en",
    timeZone: "UTC",
  },
} satisfies Meta<typeof TimeSeries>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const MultipleSeries: Story = {
  args: {
    label: "Network traffic over the last hour",
    series: [
      { label: "In", values: networkIn },
      { label: "Out", values: networkOut },
    ],
    domain: [0, 70],
    format: { style: "unit", unit: "megabit-per-second" },
  },
};

export const Threshold: Story = {
  args: {
    label: "CPU usage with an alert line",
    series: [{ label: "CPU", values: cpu.map((value) => value + 0.15) }],
    threshold: 0.8,
  },
};

// A run of nulls, and one point with a null on each side.
const withGaps = cpu.map((value, index) => {
  if (index > 80 && index < 120) {
    return null;
  }
  return index === 150 || index === 152 ? null : value;
});

export const Gaps: Story = {
  args: { label: "CPU usage with missing samples", series: [{ label: "CPU", values: withGaps }] },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-8">
      <div className="max-w-[340px]">
        <TimeSeries {...args} />
      </div>
      <div className="w-full">
        <TimeSeries {...args} />
      </div>
    </div>
  ),
};

export const LongContent: Story = {
  args: {
    label: "Network traffic by interface",
    series: [
      { label: "Received bytes on the primary uplink interface", values: networkIn },
      { label: "Transmitted bytes on the primary uplink interface", values: networkOut },
    ],
    domain: [0, 70],
    format: { style: "unit", unit: "megabit-per-second" },
  },
};

export const Empty: Story = {
  args: { label: "CPU usage, no data", times: [], series: [{ label: "CPU", values: [] }] },
};

export const RightToLeft: Story = {
  args: { locale: "ar" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
