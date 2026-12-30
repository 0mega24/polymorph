import { BarChart } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

// Fixed data: the same chart on every run, so the visual baselines hold.
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const requests = [420, 510, 480, 640, 700, 260, 190];
const api = { name: "API", values: [210, 260, 240, 380, 410, 120, 90] };
const web = { name: "Web", values: [140, 170, 160, 190, 220, 100, 70] };
const jobs = { name: "Jobs", values: [70, 80, 80, 70, 70, 40, 30] };

const meta = {
  title: "Components/BarChart",
  component: BarChart,
  args: {
    label: "Requests per weekday",
    categories: days,
    series: [{ name: "Requests", values: requests }],
    locale: "en",
  },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Grouped: Story = {
  args: { label: "Requests per weekday by service", series: [api, web, jobs] },
};

export const Stacked: Story = {
  args: { label: "Requests per weekday by service", series: [api, web, jobs], stacked: true },
};

export const Threshold: Story = {
  args: { label: "Requests with a rate limit", threshold: 600 },
};

export const Gaps: Story = {
  args: {
    label: "Requests with missing days",
    series: [
      { name: "API", values: [210, null, 240, 380, null, 120, 90] },
      { name: "Web", values: [140, 170, null, 190, 220, null, 70] },
    ],
  },
};

export const Sizes: Story = {
  args: { series: [api, web, jobs], stacked: true },
  render: (args) => (
    <div className="grid gap-8">
      <div className="max-w-[412px]">
        <BarChart {...args} />
      </div>
      <div className="max-w-[1440px]">
        <BarChart {...args} />
      </div>
      <div className="w-full">
        <BarChart {...args} />
      </div>
    </div>
  ),
};

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const LongContent: Story = {
  args: {
    label: "Outbound traffic by month",
    categories: months.map((month) => `${month} of the financial year`),
    series: [
      {
        name: "Transmitted bytes on the primary uplink interface",
        values: [12, 18, 15, 22, 30, 28, 35, 31, 26, 20, 17, 24],
      },
      {
        name: "Received bytes on the secondary uplink interface",
        values: [8, 11, 14, 13, 19, 21, 24, 22, 18, 15, 12, 16],
      },
    ],
    format: { style: "unit", unit: "gigabyte" },
  },
};

export const RightToLeft: Story = {
  args: { locale: "ar", series: [api, web] },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
