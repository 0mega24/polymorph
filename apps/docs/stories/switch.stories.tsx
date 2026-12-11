import { Field, FieldContent, FieldDescription, FieldLabel, Switch } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Switch",
  component: Switch,
  args: { "aria-label": "Airplane mode" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
export const Invalid: Story = { args: { "aria-invalid": true } };

export const WithLabel: Story = {
  render: () => (
    <Field orientation="horizontal" className="max-w-sm">
      <FieldLabel htmlFor="switch-wifi">Wi-Fi</FieldLabel>
      <Switch id="switch-wifi" defaultChecked />
    </Field>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Field orientation="horizontal" className="max-w-md">
      <FieldContent>
        <FieldLabel htmlFor="switch-share">Share anonymous usage data to help improve the product</FieldLabel>
        <FieldDescription>
          Includes which screens you open and how long actions take. Never includes the content of your documents.
        </FieldDescription>
      </FieldContent>
      <Switch id="switch-share" />
    </Field>
  ),
};

export const RTL: Story = {
  render: () => (
    <Field orientation="horizontal" className="max-w-sm" dir="rtl">
      <FieldLabel htmlFor="switch-rtl">وضع الطيران</FieldLabel>
      <Switch id="switch-rtl" defaultChecked />
    </Field>
  ),
};
