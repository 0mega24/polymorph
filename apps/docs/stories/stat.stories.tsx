import { Stat } from "@omega24/polymorph";
import { Sparkline } from "@omega24/polymorph/charts";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Stat",
  component: Stat,
  args: { value: "98%", label: "of teams still use Atlas after 90 days" },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithTrend: Story = { args: { trend: "+4%" } };
export const WithSparkline: Story = {
  args: {
    value: "5×",
    label: "more releases tracked",
    children: <Sparkline points={[27, 25, 24, 21, 18, 15, 10, 7, 3]} />,
  },
};
export const LongContent: Story = {
  args: {
    value: "1,234,567,890",
    label: "a label long enough that it has to wrap under the figure on a narrow screen",
    trend: "+12.5% vs last quarter",
  },
};
export const RightToLeft: Story = {
  args: { value: "٩٨٪", label: "من الفرق", trend: "+٤٪" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
export const Small: Story = { args: { size: "sm" } };
export const Large: Story = { args: { size: "lg" } };
export const LabelOnTop: Story = { args: { labelPosition: "top" } };
