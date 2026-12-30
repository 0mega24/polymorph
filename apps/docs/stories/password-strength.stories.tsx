import { Field, FieldLabel, PolymorphProvider } from "@omega24/polymorph";
import { PasswordInput, PasswordStrength } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { passwordScore } from "./blocks/password-score.ts";

const labels = ["Too weak", "Weak", "Fair", "Good", "Strong"] as const;

const meta = {
  title: "Forms/Password Strength",
  component: PasswordStrength,
  args: { score: 2, labels },
} satisfies Meta<typeof PasswordStrength>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllScores: Story = {
  render: (args) => (
    <div className="grid max-w-md gap-4">
      {([0, 1, 2, 3, 4] as const).map((score) => (
        <PasswordStrength key={score} {...args} score={score} />
      ))}
    </div>
  ),
};

function Linked({ dir }: { dir?: "rtl" }) {
  const [value, setValue] = useState("");
  return (
    <div className="grid max-w-md gap-2" dir={dir}>
      <Field>
        <FieldLabel htmlFor="strength-password">Password</FieldLabel>
        <PasswordInput
          id="strength-password"
          autoComplete="new-password"
          aria-describedby="strength-password-score"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
          }}
        />
      </Field>
      <PasswordStrength id="strength-password-score" score={passwordScore(value)} labels={labels} />
    </div>
  );
}

export const WithPasswordInput: Story = { render: () => <Linked /> };

export const LongLabels: Story = {
  args: {
    score: 4,
    labels: [
      "Far too weak: add more characters",
      "Weak: add numbers and symbols",
      "Fair: a longer password helps a lot",
      "Good: almost there, one more word",
      "Strong: this password is hard to guess",
    ],
  },
  decorators: [
    (Story) => (
      <div className="max-w-48">
        <Story />
      </div>
    ),
  ],
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <Linked dir="rtl" />
    </PolymorphProvider>
  ),
};
