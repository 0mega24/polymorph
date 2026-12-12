import { CopyButton, InputGroup, InputGroupAddon, InputGroupInput, PolymorphProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/CopyButton",
  component: CopyButton,
  args: { value: "sk_live_123", label: "Copy key", copiedLabel: "Copied" },
} satisfies Meta<typeof CopyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton {...args} variant="default" />
      <CopyButton {...args} variant="outline" />
      <CopyButton {...args} variant="ghost" />
      <CopyButton {...args} variant="destructive" />
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton {...args} size="sm" />
      <CopyButton {...args} size="md" />
      <CopyButton {...args} size="lg" />
    </div>
  ),
};

export const InInputGroup: Story = {
  render: (args) => (
    <div className="max-w-md">
      <InputGroup>
        <InputGroupInput aria-label="API key" readOnly defaultValue="sk_live_123" />
        <InputGroupAddon align="inline-end">
          <CopyButton {...args} variant="ghost" size="sm" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
};

export const LongContent: Story = {
  render: (args) => <CopyButton {...args} label="Copy production key" copiedLabel="Production key copied" />,
};

export const RightToLeft: Story = {
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <CopyButton {...args} label="نسخ المفتاح" copiedLabel="تم النسخ" />
      </div>
    </PolymorphProvider>
  ),
};
