import { Checkbox, Field, FieldContent, FieldDescription, FieldLabel } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  args: { "aria-label": "Accept terms" },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Indeterminate: Story = { args: { checked: "indeterminate" } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: true } };
export const Invalid: Story = { args: { "aria-invalid": true } };

export const WithLabel: Story = {
  render: () => (
    <Field orientation="horizontal">
      <Checkbox id="checkbox-terms" defaultChecked />
      <FieldLabel htmlFor="checkbox-terms">Accept terms and conditions</FieldLabel>
    </Field>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Field orientation="horizontal" className="max-w-md">
      <Checkbox id="checkbox-news" />
      <FieldContent>
        <FieldLabel htmlFor="checkbox-news">Email me about product updates, security notices and events</FieldLabel>
        <FieldDescription>
          We send at most two emails a month. You can unsubscribe at any time from the link at the bottom of each email,
          or from your account settings.
        </FieldDescription>
      </FieldContent>
    </Field>
  ),
};

export const RTL: Story = {
  render: () => (
    <Field orientation="horizontal" dir="rtl">
      <Checkbox id="checkbox-rtl" defaultChecked />
      <FieldLabel htmlFor="checkbox-rtl">أوافق على الشروط</FieldLabel>
    </Field>
  ),
};
