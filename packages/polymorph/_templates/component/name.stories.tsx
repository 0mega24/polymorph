// Copy to apps/docs/stories/<name>.stories.tsx; replace `name`/`Name`. Every variant, long content and RTL.
import { Name } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Name",
  component: Name,
} satisfies Meta<typeof Name>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: "Name" } };

export const LongContent: Story = {
  args: { children: "A very long label that has to wrap or truncate without overflowing a phone screen" },
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <Name>نص</Name>
    </div>
  ),
};
