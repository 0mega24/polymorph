import { Card, CardContent, CardHeader, CardTitle, TileGrid } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const tiles = (count: number) =>
  Array.from({ length: count }, (_, index) => (
    <Card key={index}>
      <CardHeader>
        <CardTitle>Tile {index + 1}</CardTitle>
      </CardHeader>
      <CardContent>Body text for the tile.</CardContent>
    </Card>
  ));

const meta = {
  title: "Layout/Tile Grid",
  component: TileGrid,
  args: { children: tiles(6) },
} satisfies Meta<typeof TileGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NarrowTiles: Story = { args: { min: "xs", children: tiles(12) } };
export const WideTiles: Story = { args: { min: "lg" } };
export const LongContent: Story = {
  args: {
    children: (
      <Card>
        <CardHeader>
          <CardTitle>{"A tile title that goes on and on ".repeat(5)}</CardTitle>
        </CardHeader>
        <CardContent>{"Long body. ".repeat(60)}</CardContent>
      </Card>
    ),
  },
};
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
export const ThreeColumns: Story = { args: { columns: 3 } };
export const FourColumns: Story = { args: { columns: 4, children: tiles(8) } };
export const TwoColumns: Story = { args: { columns: 2, children: tiles(4) } };
