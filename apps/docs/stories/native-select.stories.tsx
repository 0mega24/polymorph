import { NativeSelect, NativeSelectOption } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const fruits = (
  <>
    <NativeSelectOption value="">Choose a fruit</NativeSelectOption>
    <NativeSelectOption value="apple">Apple</NativeSelectOption>
    <NativeSelectOption value="banana">Banana</NativeSelectOption>
    <NativeSelectOption value="cherry">Cherry</NativeSelectOption>
  </>
);

const meta = {
  title: "Forms/Native Select",
  component: NativeSelect,
  args: { "aria-label": "Fruit", children: fruits },
} satisfies Meta<typeof NativeSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Small: Story = { args: { size: "sm" } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { "aria-invalid": true } };

export const LongContent: Story = {
  args: {
    "aria-label": "Time zone",
    defaultValue: "long",
    children: (
      <>
        <NativeSelectOption value="utc">UTC</NativeSelectOption>
        <NativeSelectOption value="long">
          (UTC+05:45) Kathmandu, Nepal Time, an unusually long option label that would overflow a phone
        </NativeSelectOption>
      </>
    ),
  },
};

export const RTL: Story = {
  render: (args) => (
    <div dir="rtl">
      <NativeSelect {...args} aria-label="فاكهة" />
    </div>
  ),
};
