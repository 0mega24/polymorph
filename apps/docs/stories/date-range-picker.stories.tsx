import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@omega24/polymorph";
import { DateRangePicker } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };
const march = { start: "2025-03-03", end: "2025-03-09" };

const meta = {
  title: "Components/Date Range Picker",
  component: DateRangePicker,
  args: { labels, locale: "en-US", placeholder: "Pick dates" },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// A fixed month in the past, so the visual baseline stays stable.
export const WithValue: Story = { args: { defaultValue: march } };

export const InField: Story = {
  render: (args) => (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="period">Period</FieldLabel>
        <DateRangePicker {...args} id="period" defaultValue={march} aria-describedby="period-help" />
        <FieldDescription id="period-help">The days the orders were placed.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="due">Due</FieldLabel>
        <DateRangePicker {...args} id="due" aria-invalid aria-describedby="due-error" />
        <FieldError id="due-error">Pick the two days.</FieldError>
      </Field>
    </FieldGroup>
  ),
};

export const MinMax: Story = { args: { defaultValue: march, min: "2025-03-01", max: "2025-03-20" } };

export const LongContent: Story = {
  args: { locale: "pt-BR", defaultValue: { start: "2025-09-17", end: "2025-09-30" } },
  decorators: [
    (Story) => (
      <div className="w-40">
        <Story />
      </div>
    ),
  ],
};

export const RightToLeft: Story = {
  args: { locale: "ar-EG", defaultValue: march },
  render: (args) => (
    <div dir="rtl">
      <DateRangePicker {...args} />
    </div>
  ),
};
