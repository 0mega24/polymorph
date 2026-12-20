import { Skeleton, Stat } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Skeleton {...args} className="size-12 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton {...args} className="h-4 w-full max-w-64" />
        <Skeleton {...args} className="h-4 w-full max-w-48" />
      </div>
    </div>
  ),
};

export const Card: Story = {
  render: (args) => (
    <div className="flex max-w-sm flex-col gap-3">
      <Skeleton {...args} className="aspect-video w-full rounded-xl" />
      <Skeleton {...args} className="h-4 w-3/4" />
      <Skeleton {...args} className="h-4 w-1/2" />
    </div>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
      {Array.from({ length: 12 }, (_, index) => (
        <div key={index} className="flex flex-col gap-2 rounded-md border p-4">
          <Skeleton {...args} className="h-4 w-2/3" />
          <Skeleton {...args} className="h-4 w-full" />
          <Skeleton {...args} className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" className="flex flex-col gap-2">
      <Skeleton {...args} className="h-4 w-48" />
      <Skeleton {...args} className="h-4 w-32" />
    </div>
  ),
};

export const Stale: Story = {
  args: { variant: "stale" },
  render: (args) => (
    <div className="flex flex-wrap gap-8">
      <div className="flex flex-col gap-1">
        <Skeleton {...args}>
          <Stat size="sm" value="1,284" label="Orders" />
        </Skeleton>
        <span className="text-sm">Stale: last update 3 min ago</span>
      </div>
      <Stat size="sm" value="97%" label="Uptime" />
    </div>
  ),
};
