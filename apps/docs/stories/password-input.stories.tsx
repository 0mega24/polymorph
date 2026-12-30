import { Field, FieldDescription, FieldLabel } from "@omega24/polymorph";
import { PasswordInput } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Password Input",
  component: PasswordInput,
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Field>
      <FieldLabel htmlFor="password">Password</FieldLabel>
      <PasswordInput id="password" autoComplete="current-password" {...args} />
    </Field>
  ),
} satisfies Meta<typeof PasswordInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NewPassword: Story = {
  render: (args) => (
    <Field>
      <FieldLabel htmlFor="new-password">New password</FieldLabel>
      <PasswordInput id="new-password" autoComplete="new-password" {...args} />
      <FieldDescription>Use at least 12 characters.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  args: { "aria-invalid": true, defaultValue: "short" },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "secret" },
};

export const LongValue: Story = {
  args: { defaultValue: "correct horse battery staple correct horse battery staple correct horse battery staple" },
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
