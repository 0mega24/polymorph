import { Stack, Switcher } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Switcher",
  component: Switcher,
} satisfies Meta<typeof Switcher>;

export default meta;
type Story = StoryObj<typeof meta>;

const plan = (label: string) => (
  <div key={label} className="rounded-md border p-4">
    {label}
  </div>
);

export const Default: Story = {
  render: (args) => <Switcher {...args}>{["Free", "Pro", "Team"].map((label) => plan(label))}</Switcher>,
};

export const Thresholds: Story = {
  render: () => (
    <Stack gap="xl">
      {(["medium", "expanded", "large"] as const).map((threshold) => (
        <Switcher key={threshold} threshold={threshold}>
          {[`threshold="${threshold}"`, "Two", "Three"].map((label) => plan(label))}
        </Switcher>
      ))}
    </Stack>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Switcher {...args}>
      {["Free", "Pro", "Team", "Enterprise"].map((name) =>
        plan(
          `${name}: every item gets an equal share of the row while there is room, and all of them stack into one column at once when there is not, so no item is ever squeezed on its own.`,
        ),
      )}
    </Switcher>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Switcher {...args}>{["مجاني", "احترافي", "فريق"].map((label) => plan(label))}</Switcher>
    </div>
  ),
};
