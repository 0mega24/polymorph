import { Calendar } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const labels = { previousMonth: "Previous month", nextMonth: "Next month" };

const meta = {
  title: "Components/Calendar",
  component: Calendar,
  args: { mode: "single", labels },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

// A fixed month in the past, so the today mark never shows and the visual baseline stays stable.
export const Default: Story = { args: { locale: "en-US", defaultValue: "2025-03-12" } };

export const Range: Story = {
  args: { mode: "range", locale: "en-US", defaultValue: { start: "2025-03-10", end: "2025-03-14" } },
};

export const MinMax: Story = {
  args: {
    locale: "en-US",
    defaultValue: "2025-03-12",
    min: "2025-03-05",
    max: "2025-03-25",
    disabled: (iso) => [0, 6].includes(new Date(`${iso}T00:00:00`).getDay()),
  },
};

export const WeekStartsMonday: Story = { args: { locale: "de-DE", weekStartsOn: 1, defaultValue: "2025-03-12" } };

export const LongContent: Story = { args: { locale: "pt-BR", defaultValue: "2025-09-17" } };

export const RightToLeft: Story = {
  args: { locale: "ar-EG", defaultValue: "2025-03-12" },
  render: (args) => (
    <div dir="rtl">
      <Calendar {...args} />
    </div>
  ),
};
