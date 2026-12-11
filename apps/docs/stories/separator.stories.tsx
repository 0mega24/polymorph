import { Separator } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Separator",
  component: Separator,
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-md">
      <h2 className="text-lg">Polymorph</h2>
      <p className="text-sm">Components for phones and big screens.</p>
      <Separator {...args} className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Source</span>
      </div>
    </div>
  ),
};

export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="flex items-center gap-4">
      <span>Left</span>
      <Separator {...args} className="h-8" />
      <span>Right</span>
    </div>
  ),
};

export const Semantic: Story = {
  args: { decorative: false },
  render: (args) => (
    <div className="max-w-md">
      <p>Section one.</p>
      <Separator {...args} className="my-4" />
      <p>Section two, announced as a separate part by screen readers.</p>
    </div>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-stretch gap-4">
      <p className="max-w-sm flex-1 basis-60">
        A vertical separator in a flex row stretches to the height of the tallest item, however many lines of text that
        item wraps onto on a narrow screen.
      </p>
      <Separator {...args} orientation="vertical" />
      <p className="max-w-sm flex-1 basis-60">Short item.</p>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" className="flex h-5 items-center gap-4 text-sm">
      <span>المستندات</span>
      <Separator {...args} orientation="vertical" />
      <span>المكونات</span>
    </div>
  ),
};
