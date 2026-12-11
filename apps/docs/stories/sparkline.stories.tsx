import { Sparkline } from "@omega24/polymorph";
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
