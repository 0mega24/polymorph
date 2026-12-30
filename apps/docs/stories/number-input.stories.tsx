import { Field, FieldDescription, FieldLabel } from "@omega24/polymorph";
import { NumberInput } from "@omega24/polymorph/inputs";
import type { NumberInputProps } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

const meta = {
  title: "Forms/Number Input",
  component: NumberInput,
  args: { decrementLabel: "Decrease", incrementLabel: "Increase" },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field>
      <FieldLabel htmlFor="count">Count</FieldLabel>
      <NumberInput id="count" name="count" min={0} max={99} step={1} defaultValue={3} {...args} />
    </Field>
  ),
} satisfies Meta<typeof NumberInput>;

function ControlledSeats(props: NumberInputProps): ReactElement {
  const [value, setValue] = useState("4");
  return (
    <Field>
      <FieldLabel htmlFor="seats">Seats</FieldLabel>
      <NumberInput
        id="seats"
        min={1}
        max={10}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
        }}
        {...props}
      />
      <FieldDescription>Value: {value}</FieldDescription>
    </Field>
  );
}

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Decimals: Story = {
  render: (args) => (
    <Field>
      <FieldLabel htmlFor="amount">Amount</FieldLabel>
      <NumberInput id="amount" min={0} max={5} step={0.5} defaultValue={2.5} {...args} />
      <FieldDescription>From 0 to 5 in steps of 0.5.</FieldDescription>
    </Field>
  ),
};

export const Controlled: Story = {
  render: (args) => <ControlledSeats {...args} />,
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 3 },
};

export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: 120, max: 99 },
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
