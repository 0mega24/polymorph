import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Status,
} from "@omega24/polymorph";
import { TileGrid } from "@omega24/polymorph/site";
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

const services = [
  {
    name: "Gitea",
    status: "up",
    ping: "12 ms",
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Crect width='8' height='8' rx='2' fill='%23609926'/%3E%3C/svg%3E",
  },
  { name: "Grafana", status: "up", ping: "31 ms", icon: "" },
  { name: "Registry", status: "down", ping: "timeout", icon: "/missing-favicon.ico" },
];

// A broken or missing favicon falls back to a two-letter monogram. Status is a dot and a word, not only a colour.
export const ServiceTiles: Story = {
  render: () => (
    <TileGrid min="xs">
      {services.map(({ name, status, ping, icon }) => (
        <Item key={name} variant="outline">
          <ItemMedia>
            <Avatar>
              <AvatarImage src={icon} alt="" />
              <AvatarFallback>{name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{name}</ItemTitle>
            <ItemDescription>
              <Status state={status === "up" ? "ok" : "down"}>{status}</Status>
            </ItemDescription>
          </ItemContent>
          <ItemActions className="text-sm text-muted-foreground tabular-nums">{ping}</ItemActions>
        </Item>
      ))}
    </TileGrid>
  ),
};
