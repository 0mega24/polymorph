import { Button, buttonVariants } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Button" },
  argTypes: {
    variant: { control: "select", options: Object.keys(buttonVariants.variants.variant) },
    size: { control: "select", options: Object.keys(buttonVariants.variants.size) },
    disabled: { control: "boolean" },
    // Only AsLink can use it: it needs a link child, not text.
    asChild: { table: { disable: true } },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Destructive: Story = { args: { variant: "destructive", children: "Delete account" } };

export const Sizes: Story = {
  argTypes: { size: { control: false } }, // each Button sets its own size
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="sm" />
      <Button {...args} size="md" />
      <Button {...args} size="lg" />
    </div>
  ),
};

export const AsLink: Story = {
  render: (args) => (
    <Button {...args} asChild>
      <a href="#next">Link styled as a button</a>
    </Button>
  ),
};

// A button keeps one line. A label longer than a phone is wide needs these classes to wrap.
const WRAP = "h-auto min-h-9 max-w-full py-2 whitespace-normal";

export const LongContent: Story = {
  render: (args) => (
    <div className="flex max-w-full flex-wrap gap-3">
      <Button {...args} className={WRAP}>
        Save the changes to every selected project
      </Button>
      <Button {...args} variant="destructive" className={WRAP}>
        Delete every selected project
      </Button>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" className="flex flex-wrap gap-3">
      <Button {...args}>حفظ</Button>
      <Button {...args} variant="outline">
        إلغاء
      </Button>
      <Button {...args} variant="destructive">
        حذف
      </Button>
    </div>
  ),
};
