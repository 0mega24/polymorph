import { Frame, Grid, Stack } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Frame",
  component: Frame,
} satisfies Meta<typeof Frame>;

export default meta;
type Story = StoryObj<typeof meta>;

// A wide striped image, so cropping is visible at every ratio.
const IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><defs><linearGradient id="g"><stop offset="0" stop-color="#6366f1"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><rect width="1200" height="600" fill="url(#g)"/><circle cx="600" cy="300" r="200" fill="#fff" fill-opacity=".5"/></svg>',
)}`;

export const Default: Story = {
  render: (args) => (
    <Frame {...args} className="max-w-xl rounded-lg">
      <img src={IMAGE} alt="Gradient with a circle" />
    </Frame>
  ),
};

export const Ratios: Story = {
  render: () => (
    <Grid min="xs">
      {(["1/1", "4/3", "3/2", "16/9", "21/9", "3/4", "9/16"] as const).map((ratio) => (
        <Stack key={ratio} gap="xs">
          <Frame ratio={ratio} className="rounded-md">
            <img src={IMAGE} alt="" />
          </Frame>
          <span className="text-sm">{ratio}</span>
        </Stack>
      ))}
    </Grid>
  ),
};

export const LongContent: Story = {
  args: { ratio: "4/3" },
  render: (args) => (
    <Frame {...args} className="max-w-md rounded-lg border">
      <div className="p-4">
        Text in a frame is cropped to the box like an image: the frame keeps its shape on every screen, so content that
        does not fit is cut off rather than stretching the layout. Use it for media, not for prose. This paragraph keeps
        going to show the crop at narrow widths, where the box gets short and only the first lines stay visible.
      </div>
    </Frame>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Frame {...args} className="max-w-xl rounded-lg">
        <img src={IMAGE} alt="تدرج لوني مع دائرة" />
      </Frame>
    </div>
  ),
};
