import { Field, FieldDescription, FieldLabel, Slider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Slider",
  component: Slider,
  args: { "aria-label": "Volume", defaultValue: [50], max: 100, step: 1 },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Range: Story = { args: { "aria-label": undefined, defaultValue: [25, 75] } };
export const Disabled: Story = { args: { disabled: true } };

export const Vertical: Story = {
  args: { orientation: "vertical", defaultValue: [30] },
  render: (args) => (
    <div className="flex h-48 gap-6">
      <Slider {...args} />
      <Slider {...args} aria-label="Treble" defaultValue={[70]} />
    </div>
  ),
};

export const WithField: Story = {
  render: (args) => (
    <Field>
      <FieldLabel id="slider-price">Price range</FieldLabel>
      <Slider {...args} aria-label={undefined} aria-labelledby="slider-price" defaultValue={[200, 800]} max={1000} />
      <FieldDescription>Set the lowest and highest price you want to see, from $0 to $1,000.</FieldDescription>
    </Field>
  ),
};

export const RTL: Story = {
  args: { dir: "rtl" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
