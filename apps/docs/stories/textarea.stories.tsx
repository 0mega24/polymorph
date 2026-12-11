import { Textarea } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Textarea",
  component: Textarea,
  args: { "aria-label": "Message", placeholder: "Type your message…" },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true, defaultValue: "Read-only notes" } };
export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "Too short" } };

export const LongContent: Story = {
  args: {
    defaultValue: Array.from(
      { length: 6 },
      (_, line) => `Line ${line + 1}: the textarea grows with its content instead of scrolling a tiny box.`,
    ).join("\n"),
  },
};

export const RTL: Story = {
  render: (args) => (
    <div dir="rtl">
      <Textarea {...args} aria-label="رسالة" placeholder="اكتب رسالتك" />
    </div>
  ),
};
