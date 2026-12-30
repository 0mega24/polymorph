import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@omega24/polymorph";
import { DatePicker } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };

const meta = {
  title: "Components/Date Picker",
  component: DatePicker,
  args: { labels, locale: "en-US", placeholder: "Pick a date" },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A fixed month in the past, so the visual baseline stays stable.
export const WithValue: Story = { args: { defaultValue: "2025-03-12" } };

export const InField: Story = {
  render: (args) => (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="start">Start date</FieldLabel>
        <DatePicker {...args} id="start" defaultValue="2025-03-12" aria-describedby="start-help" />
        <FieldDescription id="start-help">The first day of the release.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="end">End date</FieldLabel>
        <DatePicker {...args} id="end" aria-invalid aria-describedby="end-error" />
        <FieldError id="end-error">Pick an end date.</FieldError>
      </Field>
    </FieldGroup>
  ),
};

export const LongContent: Story = {
  args: { locale: "pt-BR", defaultValue: "2025-09-17" },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
};

export const RightToLeft: Story = {
  args: { locale: "ar-EG", defaultValue: "2025-03-12" },
  render: (args) => (
    <div dir="rtl">
      <DatePicker {...args} />
    </div>
  ),
};
