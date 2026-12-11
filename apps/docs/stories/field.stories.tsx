import {
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  NativeSelect,
  NativeSelectOption,
  Switch,
  Textarea,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Field",
  component: Field,
  render: (args) => (
    <Field {...args} className="max-w-sm">
      <FieldLabel htmlFor="field-username">Username</FieldLabel>
      <Input id="field-username" autoComplete="username" placeholder="ada" />
      <FieldDescription>Choose a unique username for your account.</FieldDescription>
    </Field>
  ),
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = {
  render: () => (
    <Field disabled data-disabled className="max-w-sm">
      <FieldLabel htmlFor="field-locked">Username</FieldLabel>
      <Input id="field-locked" defaultValue="ada" />
      <FieldDescription>Usernames can be changed once a year.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field data-invalid className="max-w-sm">
      <FieldLabel htmlFor="field-password">Password</FieldLabel>
      <Input id="field-password" type="password" aria-invalid aria-describedby="field-password-error" />
      <FieldError
        id="field-password-error"
        errors={[{ message: "Must be at least 12 characters." }, { message: "Must include a number." }]}
      />
    </Field>
  ),
};

/** Label above in a narrow container, beside the control once the group is at least 28rem wide. */
export const Responsive: Story = {
  render: () => (
    <FieldGroup>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="responsive-name">Display name</FieldLabel>
          <FieldDescription>Shown on your profile and in comments.</FieldDescription>
        </FieldContent>
        <Input id="responsive-name" defaultValue="Ada Lovelace" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="responsive-lang">Language</FieldLabel>
          <FieldDescription>Used for dates and numbers.</FieldDescription>
        </FieldContent>
        <NativeSelect id="responsive-lang" defaultValue="en">
          <NativeSelectOption value="en">English</NativeSelectOption>
          <NativeSelectOption value="fr">Français</NativeSelectOption>
        </NativeSelect>
      </Field>
      <Field orientation="responsive">
        <FieldLabel htmlFor="responsive-bio">Bio</FieldLabel>
        <Textarea id="responsive-bio" placeholder="A few words about you" />
      </Field>
    </FieldGroup>
  ),
};

export const FieldSetWithChoices: Story = {
  render: () => (
    <FieldSet className="max-w-md">
      <FieldLegend>Notifications</FieldLegend>
      <FieldDescription>Choose how we reach you.</FieldDescription>
      <FieldGroup className="gap-3">
        <Field orientation="horizontal">
          <Checkbox id="notify-email" defaultChecked />
          <FieldLabel htmlFor="notify-email" className="font-normal">
            Email
          </FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="notify-sms" />
          <FieldLabel htmlFor="notify-sms" className="font-normal">
            Text message
          </FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled>
          <Checkbox id="notify-fax" disabled />
          <FieldLabel htmlFor="notify-fax" className="font-normal">
            Fax (retired)
          </FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Field orientation="horizontal" className="max-w-lg">
      <FieldContent>
        <FieldLabel htmlFor="field-long">
          Automatically archive conversations that have had no activity for more than ninety days
        </FieldLabel>
        <FieldDescription>
          Archived conversations stay searchable and come back to the inbox as soon as someone replies. This applies to
          every workspace you own, including ones shared with external collaborators.
        </FieldDescription>
      </FieldContent>
      <Switch id="field-long" />
    </Field>
  ),
};

export const RTL: Story = {
  render: () => (
    <FieldGroup dir="rtl">
      <Field orientation="responsive">
        <FieldLabel htmlFor="rtl-name">الاسم</FieldLabel>
        <Input id="rtl-name" placeholder="اكتب اسمك" />
      </Field>
    </FieldGroup>
  ),
};
