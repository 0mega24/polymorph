import { Input } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Input",
  component: Input,
  args: { "aria-label": "Email", type: "email", placeholder: "you@example.com" },
  decorators: [
    (Story) => (
      <div className="max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true, defaultValue: "locked@example.com" } };
export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "not-an-email" } };

export const Types: Story = {
  render: () => (
    <div className="grid gap-3">
      <Input aria-label="Password" type="password" defaultValue="hunter22" />
      <Input aria-label="Quantity" type="number" inputMode="numeric" defaultValue={3} />
      <Input aria-label="Search" type="search" placeholder="Search…" enterKeyHint="search" />
      <Input aria-label="Avatar" type="file" />
    </div>
  ),
};

export const LongContent: Story = {
  args: {
    "aria-label": "Address",
    type: "text",
    defaultValue: "Flat 4B, 1234 Extraordinarily Long Street Name That Keeps Going, Some Town, Some Region, 12345",
  },
};

export const RTL: Story = {
  render: () => (
    <div dir="rtl">
      <Input aria-label="الاسم" placeholder="اكتب اسمك" />
    </div>
  ),
};
