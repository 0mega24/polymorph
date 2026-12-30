import { Field, FieldLabel } from "@omega24/polymorph";
import { OtpInput } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Otp Input",
  component: OtpInput,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field>
      <FieldLabel htmlFor="code">Verification code</FieldLabel>
      <OtpInput id="code" name="code" {...args} />
    </Field>
  ),
} satisfies Meta<typeof OtpInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Length4: Story = { args: { length: 4 } };
export const Text: Story = { args: { inputMode: "text", defaultValue: "a1B2c3" } };
// A full code with the caret at the end must not scroll the cells.
export const Filled: Story = { args: { defaultValue: "123456", autoFocus: true } };
export const Invalid: Story = { args: { "aria-invalid": true, defaultValue: "12" } };
export const Disabled: Story = { args: { disabled: true, defaultValue: "123456" } };

export const RTL: Story = {
  render: (args) => (
    <div dir="rtl">
      <Field>
        <FieldLabel htmlFor="code-rtl">رمز التحقق</FieldLabel>
        <OtpInput id="code-rtl" defaultValue="123456" {...args} />
      </Field>
    </div>
  ),
};
