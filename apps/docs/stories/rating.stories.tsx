import { Rating } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Rating",
  component: Rating,
  args: { value: 4.5, label: "4.5 out of 5 stars" },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: 0, label: "No rating" } };
export const Full: Story = { args: { value: 5, label: "5 out of 5 stars" } };
export const TenStars: Story = { args: { value: 7.5, max: 10, label: "7.5 out of 10" } };
export const Large: Story = { args: { className: "text-3xl" } };
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
export const Brand: Story = { args: { tone: "brand" } };
export const Signal: Story = { args: { tone: "signal" } };
export const InheritsTextColour: Story = { args: { className: "text-primary" } };
