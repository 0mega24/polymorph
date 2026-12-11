import { Button, Cover, CoverCenter } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Cover",
  component: Cover,
} satisfies Meta<typeof Cover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Cover {...args} className="rounded-md border">
      <header>Polymorph</header>
      <CoverCenter className="text-center">
        <h1 className="text-4xl">One toolkit for phones and 4K</h1>
      </CoverCenter>
      <footer className="flex justify-center">
        <Button>Get started</Button>
      </footer>
    </Cover>
  ),
};

export const OnlyChild: Story = {
  render: (args) => (
    <Cover {...args} className="items-center rounded-md border">
      <h1 className="text-4xl">Centred on its own</h1>
    </Cover>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Cover {...args} className="rounded-md border">
      <header>Polymorph</header>
      <CoverCenter>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index} className="mb-4">
            When the content is taller than the screen, the cover grows with it instead of clipping, and the header and
            footer stay at its ends.
          </p>
        ))}
      </CoverCenter>
      <footer>Footer</footer>
    </Cover>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <Cover {...args} className="rounded-md border">
        <header>بوليمورف</header>
        <CoverCenter>
          <h1 className="text-4xl">مجموعة واحدة للهواتف والشاشات الكبيرة</h1>
        </CoverCenter>
        <footer>تذييل</footer>
      </Cover>
    </div>
  ),
};
