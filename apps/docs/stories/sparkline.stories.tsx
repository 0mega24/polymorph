import { Sparkline } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Sparkline",
  component: Sparkline,
  args: { points: [1, 3, 2, 5, 4, 7, 9], label: "Rising over seven days" },
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Falling: Story = { args: { points: [9, 8, 6, 7, 4, 2, 1], label: "Falling" } };
export const Flat: Story = { args: { points: [4, 4, 4, 4], label: "Flat" } };
export const Decorative: Story = { render: (args) => <Sparkline points={args.points} /> };
export const ManyPoints: Story = {
  args: { points: Array.from({ length: 200 }, (_, i) => Math.sin(i / 8) * 10 + i / 10), label: "Long series" },
};
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};

const row = "flex flex-wrap items-center gap-6";
const item = "flex items-center gap-2 text-sm whitespace-nowrap";

export const Domain: Story = {
  render: () => (
    <div className={row}>
      <span className={item}>
        <Sparkline points={[20, 22, 21, 24, 23, 23]} domain={[0, 100]} label="CPU 23 percent" />
        CPU 23%
      </span>
      <span className={item}>
        <Sparkline points={[90, 93, 94, 96, 95, 95]} domain={[0, 100]} label="CPU 95 percent" />
        CPU 95%
      </span>
    </div>
  ),
};

export const Threshold: Story = {
  render: () => (
    <span className={item}>
      <Sparkline
        points={[40, 55, 72, 90, 85, 60, 95]}
        domain={[0, 100]}
        threshold={80}
        label="Latency, above the limit twice"
      />
      Above the limit of 80 twice
    </span>
  ),
};

export const Tones: Story = {
  render: () => (
    <div className={row}>
      {(["default", "brand", "signal", "muted"] as const).map((tone) => (
        <span key={tone} className={item}>
          <Sparkline points={[1, 3, 2, 5, 4, 7]} tone={tone} />
          {tone}
        </span>
      ))}
    </div>
  ),
};

export const Gaps: Story = {
  args: { points: [3, 4, 5, null, null, 6, null, 5, 7, 8], label: "Two missed stretches and one lone sample" },
};

export const Band: Story = {
  args: {
    points: [4, 5, 4, 6, 7, 6],
    band: [
      [2, 6],
      [3, 8],
      [2, 6],
      [4, 9],
      [5, 10],
      [4, 8],
    ],
    label: "Average with min and max",
  },
};

export const FullWidth: Story = { args: { className: "max-w-none" } };
