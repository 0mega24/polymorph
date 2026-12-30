import { Container } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Container",
  component: Container,
  args: { children: "Content in the page column. Its width is the preset's wrap width." },
  decorators: [
    (Story) => (
      <div className="bg-muted">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithBackground: Story = { args: { className: "bg-background py-8" } };
export const RightToLeft: Story = {
  args: { children: "المحتوى في عمود الصفحة" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
