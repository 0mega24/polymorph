import { Pane } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Pane",
  component: Pane,
} satisfies Meta<typeof Pane>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { title: "0:main", children: "A pane with a title line." } };
export const Active: Story = {
  args: { title: "1:logs", active: true, children: "The active pane has a primary border." },
};
export const WithoutTitle: Story = { args: { children: "No title, so the region has no name." } };
export const LongContent: Story = {
  args: {
    title: "A title line long enough that it has to wrap onto a second line on a phone screen",
    children: "Content that is just as long as the title above it, to check how the pane wraps text. ".repeat(6),
  },
};
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Pane title="٠:الرئيسية" active>
        لوحة بعنوان وحدود بدء منطقية.
      </Pane>
    </div>
  ),
};
