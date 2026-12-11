import { Checkbox, Input, Label } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Label",
  component: Label,
  args: { children: "Email address", htmlFor: "label-email" },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="grid max-w-sm gap-2">
      <Label {...args} />
      <Input id="label-email" type="email" placeholder="you@example.com" />
    </div>
  ),
};

export const WithCheckbox: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-terms" />
      <Label htmlFor="label-terms">Accept the terms</Label>
    </div>
  ),
};

export const DisabledControl: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="label-off" disabled />
      <Label htmlFor="label-off">Unavailable option</Label>
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <div className="flex max-w-sm items-start gap-2">
      <Checkbox id="label-long" />
      <Label htmlFor="label-long" className="leading-snug">
        Send me occasional product news, release notes and the quarterly newsletter about new components
      </Label>
    </div>
  ),
};

export const RTL: Story = {
  render: () => (
    <div dir="rtl" className="flex items-center gap-2">
      <Checkbox id="label-rtl" />
      <Label htmlFor="label-rtl">أوافق على الشروط</Label>
    </div>
  ),
};
