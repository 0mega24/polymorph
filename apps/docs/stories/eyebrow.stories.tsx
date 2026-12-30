import { Eyebrow } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Eyebrow",
  component: Eyebrow,
  args: { children: "Release notes" },
} satisfies Meta<typeof Eyebrow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AboveHeading: Story = {
  render: (args) => (
    <div>
      <Eyebrow {...args} />
      <h2 className="text-2xl font-semibold">What shipped this month</h2>
    </div>
  ),
};
export const LongContent: Story = {
  args: { children: "A very long eyebrow label that has to wrap instead of widening the page on a phone screen" },
};
export const RightToLeft: Story = {
  args: { children: "ملاحظات الإصدار" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
