import { Field, FieldDescription, FieldLabel } from "@omega24/polymorph";
import { ColorInput } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ComponentProps, ReactElement } from "react";

const noop = (): void => {
  // The story keeps the value itself.
};

function Controlled(args: ComponentProps<typeof ColorInput>): ReactElement {
  const [value, setValue] = useState(args.value);
  return (
    <Field>
      <FieldLabel htmlFor="accent">Accent</FieldLabel>
      <ColorInput {...args} id="accent" name="accent" value={value} onValueChange={setValue} />
      <FieldDescription>Type a hex value or pick a colour.</FieldDescription>
    </Field>
  );
}

const meta = {
  title: "Forms/Color Input",
  component: ColorInput,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  args: { value: "#2563eb", onValueChange: noop, pickerLabel: "Pick accent colour" },
  render: (args) => <Controlled {...args} />,
} satisfies Meta<typeof ColorInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSwatches: Story = {
  args: { swatches: ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"] },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Invalid: Story = {
  args: { "aria-invalid": true, value: "#ffffff" },
};

export const Rtl: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
