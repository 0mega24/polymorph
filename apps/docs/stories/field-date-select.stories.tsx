// The admin app's date and select: native controls in a Field (no custom part). e2e runs each story under every
// preset, light and dark, so these stories are the proof that the native controls fit every look.
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  NativeSelect,
  NativeSelectOption,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement } from "react";

const meta = {
  title: "Forms/Field Date and Select",
  component: Field,
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

type Text = { date: string; dateHelp: string; channel: string; choose: string; beta: string; stable: string };

const english: Text = {
  date: "Start date",
  dateHelp: "The first day of the release.",
  channel: "Channel",
  choose: "Choose a channel",
  beta: "Beta",
  stable: "Stable",
};

type FormProps = { id: string; text?: Text; invalid?: boolean; disabled?: boolean };

function ReleaseFields({ id, text = english, invalid = false, disabled = false }: FormProps): ReactElement {
  const bad = invalid || undefined;
  const off = disabled || undefined;
  return (
    <FieldGroup className="max-w-sm">
      <Field data-invalid={bad} data-disabled={off}>
        <FieldLabel htmlFor={`${id}-date`}>{text.date}</FieldLabel>
        <Input
          id={`${id}-date`}
          type="date"
          defaultValue={invalid ? undefined : "2026-03-01"}
          required
          disabled={disabled}
          aria-invalid={bad}
          aria-describedby={`${id}-date-help`}
        />
        <FieldDescription id={`${id}-date-help`}>{text.dateHelp}</FieldDescription>
      </Field>
      <Field data-invalid={bad} data-disabled={off}>
        <FieldLabel htmlFor={`${id}-channel`}>{text.channel}</FieldLabel>
        <NativeSelect
          id={`${id}-channel`}
          required
          disabled={disabled}
          defaultValue={invalid ? "" : "beta"}
          aria-invalid={bad}
          aria-describedby={invalid ? `${id}-channel-error` : undefined}
          className="w-full"
        >
          <NativeSelectOption value="">{text.choose}</NativeSelectOption>
          <NativeSelectOption value="beta">{text.beta}</NativeSelectOption>
          <NativeSelectOption value="stable">{text.stable}</NativeSelectOption>
        </NativeSelect>
        {invalid ? <FieldError id={`${id}-channel-error`} errors={[{ message: text.choose }]} /> : null}
      </Field>
    </FieldGroup>
  );
}

export const Default: Story = { render: () => <ReleaseFields id="default" /> };

export const Invalid: Story = { render: () => <ReleaseFields id="invalid" invalid /> };

export const Disabled: Story = { render: () => <ReleaseFields id="disabled" disabled /> };

export const LongContent: Story = {
  render: () => (
    <ReleaseFields
      id="long"
      text={{
        ...english,
        date: "The first calendar day on which the release is visible to every customer",
        dateHelp: "Customers in time zones behind UTC see the release on the evening of the day before.",
        stable: "Stable channel, for every customer who did not opt in to an early release",
      }}
    />
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <ReleaseFields
        id="rtl"
        text={{
          date: "تاريخ البدء",
          dateHelp: "اليوم الأول للإصدار.",
          channel: "القناة",
          choose: "اختر قناة",
          beta: "تجريبي",
          stable: "مستقر",
        }}
      />
    </div>
  ),
};
