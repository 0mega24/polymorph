import { Cluster, Stack } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Cluster",
  component: Cluster,
} satisfies Meta<typeof Cluster>;

export default meta;
type Story = StoryObj<typeof meta>;

const TAGS = ["React", "Radix", "Tailwind CSS", "Phones", "1440p", "4K", "Accessibility", "Right-to-left", "Themes"];

const tag = (label: string) => (
  <span key={label} className="rounded-md border px-2 py-1 text-sm">
    {label}
  </span>
);

export const Default: Story = {
  render: (args) => <Cluster {...args}>{TAGS.map((label) => tag(label))}</Cluster>,
};

export const Justify: Story = {
  render: () => (
    <Stack gap="lg">
      {(["start", "center", "end", "between"] as const).map((justify) => (
        <Cluster key={justify} justify={justify} className="rounded-md border p-2">
          {[`justify="${justify}"`, "Two", "Three"].map((label) => tag(label))}
        </Cluster>
      ))}
    </Stack>
  ),
};

export const Align: Story = {
  render: () => (
    <Stack gap="lg">
      {(["start", "center", "end", "baseline", "stretch"] as const).map((align) => (
        <Cluster key={align} align={align} className="rounded-md border p-2">
          <span className="rounded-md border p-4 text-2xl">{`align="${align}"`}</span>
          {["Small", "Items"].map((label) => tag(label))}
        </Cluster>
      ))}
    </Stack>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Cluster {...args}>
      {[...TAGS, ...TAGS].map((label, index) => tag(`${label} ${index}`))}
      {tag("A long tag that has to wrap onto several lines on a narrow phone screen rather than overflow it")}
    </Cluster>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Cluster {...args}>{["واحد", "اثنان", "ثلاثة", "أربعة", "خمسة"].map((label) => tag(label))}</Cluster>
    </div>
  ),
};
