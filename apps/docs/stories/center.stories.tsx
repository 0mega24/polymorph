import { Center, Grid, Stack } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Center",
  component: Center,
} satisfies Meta<typeof Center>;

export default meta;
type Story = StoryObj<typeof meta>;

const PROSE =
  "Running text is easiest to read at around seventy characters per line. On a phone the screen is narrower than that, so the column simply fills it, minus the gutters. On a 1440p or 4K monitor the column stops growing and sits in the middle, so the eye never has to travel across the whole screen to find the start of the next line.";

export const Prose: Story = {
  render: (args) => (
    <Center {...args}>
      <Stack>
        <h2 className="text-2xl">A readable measure</h2>
        <p>{PROSE}</p>
        <p>{PROSE}</p>
      </Stack>
    </Center>
  ),
};

export const Content: Story = {
  args: { measure: "content" },
  render: (args) => (
    <Center {...args}>
      <Grid>
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="rounded-md border p-4">{`Panel ${index + 1}`}</div>
        ))}
      </Grid>
    </Center>
  ),
};

export const NoGutters: Story = {
  args: { gutters: false },
  render: (args) => (
    <Center {...args}>
      <p>{PROSE}</p>
    </Center>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Center {...args}>
      <Stack>
        {Array.from({ length: 6 }, (_, index) => (
          <p key={index}>{PROSE}</p>
        ))}
        <p className="wrap-anywhere">
          https://example.com/a/very/long/address/without/any/spaces/that/still/has/to/fit/on/a/phone
        </p>
      </Stack>
    </Center>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Center {...args}>
        <p>
          النص الطويل أسهل في القراءة عندما يكون عرض السطر معتدلاً. على الهاتف يملأ العمود الشاشة، وعلى الشاشات الكبيرة
          يتوقف عن الاتساع ويبقى في المنتصف.
        </p>
      </Center>
    </div>
  ),
};
