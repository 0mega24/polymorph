import { Price } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Price",
  component: Price,
  args: { amount: "$24", note: "per seat, per month" },
} satisfies Meta<typeof Price>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AmountOnly: Story = { args: { note: undefined } };
export const LongContent: Story = {
  args: { amount: "$1,234,567.89", note: "billed annually, excluding taxes and fees that depend on your region" },
};
export const RightToLeft: Story = {
  args: { amount: "٢٤ ر.س", note: "شهريًا" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
