import { ToggleGroup, ToggleGroupItem } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const ALIGN = ["Start", "Center", "End"];

const meta = {
  title: "Forms/Toggle Group",
  component: ToggleGroup,
  args: { type: "single", defaultValue: "Center", "aria-label": "Text alignment" },
  render: (args) => (
    <ToggleGroup {...args}>
      {ALIGN.map((item) => (
        <ToggleGroupItem key={item} value={item}>
          {item}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
} satisfies Meta<typeof ToggleGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Disabled: Story = { args: { variant: "outline", disabled: true } };

export const Segmented: Story = { args: { variant: "segmented" } };
export const Chips: Story = { args: { variant: "chip" } };

export const Swatches: Story = {
  args: { variant: "swatch", defaultValue: "ink", "aria-label": "Colour" },
  render: (args) => (
    <ToggleGroup {...args}>
      {[
        ["ink", "#1a1a1a"],
        ["red", "#d9381e"],
        ["green", "#2e7d32"],
        ["blue", "#1d4ed8"],
      ].map(([name, color]) => (
        <ToggleGroupItem key={name} value={name ?? ""} color={color} aria-label={name} />
      ))}
    </ToggleGroup>
  ),
};

export const Multiple: Story = {
  args: { type: "multiple", defaultValue: ["Bold"], variant: "outline", "aria-label": "Text style" },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="Bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="Italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="Underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div className="grid justify-items-start gap-3">
      <ToggleGroup {...args} variant="outline" size="sm" aria-label="Small" />
      <ToggleGroup {...args} variant="outline" size="md" aria-label="Medium" />
      <ToggleGroup {...args} variant="outline" size="lg" aria-label="Large" />
    </div>
  ),
  args: {
    children: ALIGN.map((item) => (
      <ToggleGroupItem key={item} value={item}>
        {item}
      </ToggleGroupItem>
    )),
  },
};

export const LongContent: Story = {
  args: { variant: "outline", defaultValue: "Wed", "aria-label": "Day of the week" },
  render: (args) => (
    <ToggleGroup {...args}>
      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
        <ToggleGroupItem key={day} value={day.slice(0, 3)}>
          {day}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  ),
};

export const RTL: Story = {
  args: { variant: "outline", dir: "rtl" },
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
