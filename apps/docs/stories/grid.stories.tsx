import { Grid, Stack } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Grid",
  component: Grid,
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

const card = (label: string, index: number) => (
  <div key={index} className="rounded-md border p-4">
    {label}
  </div>
);

const labels = (count: number) => Array.from({ length: count }, (_, index) => `Card ${index + 1}`);

export const Default: Story = {
  render: (args) => <Grid {...args}>{labels(12).map((label, index) => card(label, index))}</Grid>,
};

export const Minimums: Story = {
  render: () => (
    <Stack gap="xl">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((min) => (
        <Stack key={min} gap="xs">
          <h2 className="text-lg">{`min="${min}"`}</h2>
          <Grid min={min} gap="sm">
            {labels(6).map((label, index) => card(label, index))}
          </Grid>
        </Stack>
      ))}
    </Stack>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Grid {...args}>
      {labels(9).map((label, index) =>
        card(
          `${label}: cards hold real content of different lengths. Rows take the height of their tallest card, and the number of columns follows the width available, from one on a phone to many on a 4K screen.`,
          index,
        ),
      )}
    </Grid>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Grid {...args}>
        {["بطاقة ١", "بطاقة ٢", "بطاقة ٣", "بطاقة ٤", "بطاقة ٥"].map((label, index) => card(label, index))}
      </Grid>
    </div>
  ),
};
