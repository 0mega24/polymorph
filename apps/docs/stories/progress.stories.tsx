import { PolymorphProvider, Progress } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Progress",
  component: Progress,
  args: { value: 60, "aria-label": "Upload progress" },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { value: 0 } };
export const Complete: Story = { args: { value: 100 } };
export const CustomMax: Story = { args: { value: 3, max: 8, "aria-label": "Steps completed" } };
export const Indeterminate: Story = { args: { value: null, "aria-label": "Loading" } };

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid max-w-md gap-2">
      <div className="flex justify-between text-sm">
        <span id="storage-label">Storage</span>
        <span>6.2 GB of 10 GB</span>
      </div>
      <Progress {...args} aria-label={undefined} aria-labelledby="storage-label" value={62} />
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Progress {...args} aria-label="التقدم" value={30} />
      </div>
    </PolymorphProvider>
  ),
};
