import { RadialMeter } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/RadialMeter",
  component: RadialMeter,
  args: { value: 0.72, "aria-label": "CPU", children: "72%" },
} satisfies Meta<typeof RadialMeter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Gauge: Story = { args: { variant: "gauge" } };

// Lower is better here: low 0.5 and high 0.8 make 0.4 optimum, 0.6 suboptimum and 0.9 even less good.
const range = { low: 0.5, high: 0.8, optimum: 0.2 } as const;

export const States: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <RadialMeter aria-label="Disk A" value={0.4} {...range}>
        40% · OK
      </RadialMeter>
      <RadialMeter aria-label="Disk B" value={0.6} {...range}>
        60% · High
      </RadialMeter>
      <RadialMeter aria-label="Disk C" value={0.9} {...range}>
        90% · Full
      </RadialMeter>
    </div>
  ),
};

// Phone, desktop and full width: at a 3840px viewport (the e2e layout and sweep runs) the last one is the 4K step.
export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-8">
      <div className="max-w-[412px]">
        <RadialMeter {...args} />
      </div>
      <div className="max-w-[1440px]">
        <RadialMeter {...args} />
      </div>
      <div className="w-full">
        <RadialMeter {...args} />
      </div>
    </div>
  ),
};

export const LongContent: Story = {
  args: { children: "72% of the 16 GiB memory pool is in use by the worker processes" },
};

export const RightToLeft: Story = {
  args: { children: "٧٢٪" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
