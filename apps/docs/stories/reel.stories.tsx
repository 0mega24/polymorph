import { Reel } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Reel",
  component: Reel,
} satisfies Meta<typeof Reel>;

export default meta;
type Story = StoryObj<typeof meta>;

const item = (label: string, index: number) => (
  <div key={index} className="rounded-md border p-4">
    {label}
  </div>
);

const albums = Array.from({ length: 12 }, (_, index) => `Album ${index + 1}`);

export const Default: Story = {
  args: { itemWidth: "md" },
  render: (args) => (
    <Reel {...args} asChild aria-label="Albums">
      <section>{albums.map((label, index) => item(label, index))}</section>
    </Reel>
  ),
};

export const ItemWidths: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {(["auto", "sm", "md", "lg"] as const).map((itemWidth) => (
        <Reel key={itemWidth} itemWidth={itemWidth} asChild aria-label={`itemWidth ${itemWidth}`}>
          <section>{albums.map((label, index) => item(`${label} (${itemWidth})`, index))}</section>
        </Reel>
      ))}
    </div>
  ),
};

export const LongContent: Story = {
  args: { itemWidth: "lg" },
  render: (args) => (
    <Reel {...args} asChild aria-label="Articles">
      <section>
        {albums.map((label, index) =>
          item(
            `${label}: items keep their width and the row scrolls sideways inside itself, snapping to each item, so the page never scrolls horizontally however many there are.`,
            index,
          ),
        )}
      </section>
    </Reel>
  ),
};

export const RightToLeft: Story = {
  args: { itemWidth: "sm" },
  render: (args) => (
    <div dir="rtl">
      <Reel {...args} asChild aria-label="ألبومات">
        <section>{albums.map((_, index) => item(`ألبوم ${index + 1}`, index))}</section>
      </Reel>
    </div>
  ),
};
