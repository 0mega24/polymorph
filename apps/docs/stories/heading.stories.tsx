import { Heading } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Heading",
  component: Heading,
  args: { children: "Ship on time, on every screen." },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Section: Story = { args: { size: "section" } };
export const Display: Story = { args: { level: 1, size: "display" } };
export const Title: Story = { args: { level: 1, size: "title" } };
export const Item: Story = { args: { level: 3, size: "item" } };
export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Heading level={1} size="display">
        Display
      </Heading>
      <Heading level={1} size="title">
        Title
      </Heading>
      <Heading size="section">Section</Heading>
      <Heading level={3} size="item">
        Item
      </Heading>
    </div>
  ),
};
export const LongContent: Story = {
  args: {
    level: 1,
    size: "display",
    children: "Identity, product and type for companies that make physical things and need them to be read",
  },
};
export const RightToLeft: Story = {
  args: { children: "أرسل في الوقت المحدد، على كل شاشة" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
