import { MonthView, MonthViewEvent } from "@omega24/polymorph/dates";
import type { MonthViewProps } from "@omega24/polymorph/dates";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Month View",
  component: MonthView,
  args: { month: "2025-03", label: "March 2025 events", locale: "en-US" },
} satisfies Meta<typeof MonthView>;

export default meta;
type Story = StoryObj<typeof meta>;

// A fixed month in the past, so the visual baseline stays stable.
function Sample(args: MonthViewProps) {
  return (
    <MonthView {...args}>
      <MonthViewEvent date="2025-03-03" href="#launch">
        Launch
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-12" href="#review">
        Design review
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-12" href="#standup" variant="secondary">
        Standup
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-20" href="#retro" variant="outline">
        Retro
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-28" href="#freeze" variant="destructive">
        Code freeze
      </MonthViewEvent>
    </MonthView>
  );
}

export const Default: Story = { render: (args) => <Sample {...args} /> };

export const Variants: Story = {
  render: (args) => (
    <MonthView {...args}>
      <MonthViewEvent date="2025-03-10" href="#a">
        Default
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-10" href="#b" variant="secondary">
        Secondary
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-10" href="#c" variant="outline">
        Outline
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-10" href="#d" variant="destructive">
        Destructive
      </MonthViewEvent>
    </MonthView>
  ),
};

export const More: Story = {
  args: {
    maxEvents: 2,
    renderMore: (date, hidden) => (
      <a href={`#${date}`} className="hit-area inline-block text-xs underline">
        +{hidden} more
      </a>
    ),
  },
  render: (args) => (
    <MonthView {...args}>
      {["Planning", "Standup", "Review", "Demo"].map((name) => (
        <MonthViewEvent key={name} date="2025-03-12" href={`#${name}`}>
          {name}
        </MonthViewEvent>
      ))}
      <MonthViewEvent date="2025-03-19" href="#one">
        Offsite
      </MonthViewEvent>
    </MonthView>
  ),
};

export const WeekStartsMonday: Story = {
  args: { locale: "de-DE", weekStartsOn: 1 },
  render: (args) => (
    <MonthView {...args}>
      <MonthViewEvent date="2025-03-12" href="#a">
        Sprint-Review
      </MonthViewEvent>
    </MonthView>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <MonthView {...args}>
      <MonthViewEvent date="2025-03-12" href="#a">
        Quarterly planning with every team lead and the whole platform group
      </MonthViewEvent>
      <MonthViewEvent date="2025-03-12" href="#b" variant="secondary">
        Another very long event name that must be cut off
      </MonthViewEvent>
    </MonthView>
  ),
};

export const RightToLeft: Story = {
  args: { locale: "ar-EG" },
  render: (args) => (
    <div dir="rtl">
      <MonthView {...args}>
        <MonthViewEvent date="2025-03-12" href="#a">
          اجتماع
        </MonthViewEvent>
      </MonthView>
    </div>
  ),
};

// A narrow container: under `@sm` the same markup is an agenda.
export const Agenda: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-80">
        <Story />
      </div>
    ),
  ],
  render: (args) => <Sample {...args} />,
};
