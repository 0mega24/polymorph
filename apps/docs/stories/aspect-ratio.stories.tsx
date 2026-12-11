import { AspectRatio } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/AspectRatio",
  component: AspectRatio,
  args: { ratio: 16 / 9 },
} satisfies Meta<typeof AspectRatio>;

export default meta;
type Story = StoryObj<typeof meta>;

const IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#0ea5e9"/><circle cx="400" cy="400" r="250" fill="#fff" fill-opacity=".5"/></svg>',
)}`;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-xl">
      <AspectRatio {...args} className="overflow-hidden rounded-lg">
        <img src={IMAGE} alt="A circle on blue" className="size-full object-cover" />
      </AspectRatio>
    </div>
  ),
};

export const Ratios: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-4">
      {[1, 4 / 3, 16 / 9, 3 / 4].map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio} className="overflow-hidden rounded-md">
          <img src={IMAGE} alt="" className="size-full object-cover" />
        </AspectRatio>
      ))}
    </div>
  ),
};

export const LongContent: Story = {
  args: { ratio: 2 },
  render: (args) => (
    <div className="max-w-md">
      <AspectRatio {...args} className="overflow-hidden rounded-lg border">
        <p className="p-4">
          The box keeps its ratio whatever is inside it. Content that does not fit is clipped here by the
          overflow-hidden class on the box rather than stretching it, which is why aspect ratios suit media better than
          text. This sentence continues past the bottom edge on a narrow phone screen.
        </p>
      </AspectRatio>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" className="max-w-xl">
      <AspectRatio {...args} className="overflow-hidden rounded-lg">
        <img src={IMAGE} alt="دائرة على خلفية زرقاء" className="size-full object-cover" />
      </AspectRatio>
    </div>
  ),
};
