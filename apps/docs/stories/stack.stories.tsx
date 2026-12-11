import { Stack } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Stack",
  component: Stack,
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

const box = (label: string) => (
  <div key={label} className="rounded-md border p-4">
    {label}
  </div>
);

export const Default: Story = {
  render: (args) => <Stack {...args}>{["First", "Second", "Third"].map((label) => box(label))}</Stack>,
};

export const Gaps: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-8">
      {(["none", "xs", "sm", "md", "lg", "xl"] as const).map((gap) => (
        <Stack key={gap} gap={gap}>
          {[`gap="${gap}"`, "Second", "Third"].map((label) => box(label))}
        </Stack>
      ))}
    </div>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Stack {...args}>
      {Array.from({ length: 4 }, (_, index) =>
        box(
          `Paragraph ${index + 1}: a stack keeps the same rhythm between blocks whatever they contain, from a single word to several lines of running text that wrap at the edge of a phone screen and stretch out across a 4K monitor.`,
        ),
      )}
    </Stack>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Stack {...args}>{["الأول", "الثاني", "الثالث"].map((label) => box(label))}</Stack>
    </div>
  ),
};
