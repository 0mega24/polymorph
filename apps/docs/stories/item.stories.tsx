import {
  Avatar,
  AvatarFallback,
  Button,
  Icon,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Item",
  component: Item,
} satisfies Meta<typeof Item>;

export default meta;
type Story = StoryObj<typeof meta>;

function Basic({ variant }: { variant: "default" | "outline" | "muted" }) {
  return (
    <Item variant={variant}>
      <ItemMedia variant="icon">
        <Icon name="info" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Two-factor authentication</ItemTitle>
        <ItemDescription>Protect your account with a second step at sign-in.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Enable
        </Button>
      </ItemActions>
    </Item>
  );
}

export const Default: Story = { render: () => <Basic variant="default" /> };

export const Variants: Story = {
  render: () => (
    <div className="grid max-w-2xl gap-4">
      <Basic variant="default" />
      <Basic variant="outline" />
      <Basic variant="muted" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid max-w-2xl gap-4">
      <Item variant="outline" size="xs">
        <ItemContent>
          <ItemTitle>Extra small item</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Icon name="chevron-right" />
        </ItemActions>
      </Item>
      <Item variant="outline" size="sm">
        <ItemContent>
          <ItemTitle>Small item</ItemTitle>
        </ItemContent>
        <ItemActions>
          <Icon name="chevron-right" />
        </ItemActions>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Default item</ItemTitle>
        </ItemContent>
      </Item>
    </div>
  ),
};

const people = ["Ada Lovelace", "Grace Hopper", "Katherine Johnson"];

export const Group: Story = {
  render: () => (
    <ItemGroup className="max-w-xl rounded-md border">
      {people.map((name, index) => (
        <div key={name}>
          {index > 0 && <ItemSeparator />}
          <Item>
            <ItemMedia>
              <Avatar>
                <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
              <ItemDescription>{name.split(" ")[0]?.toLowerCase()}@example.com</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="sm">
                Message
              </Button>
            </ItemActions>
          </Item>
        </div>
      ))}
    </ItemGroup>
  ),
};

export const AsLink: Story = {
  render: () => (
    <Item asChild variant="outline" size="sm" className="max-w-md">
      <a href="#profile">
        <ItemContent>
          <ItemTitle>Your profile has been verified</ItemTitle>
        </ItemContent>
        <ItemActions className="basis-auto">
          <Icon name="chevron-right" />
        </ItemActions>
      </a>
    </Item>
  ),
};

export const HeaderAndFooter: Story = {
  render: () => (
    <Item variant="outline" className="max-w-sm">
      <ItemHeader>
        <span className="text-xs font-medium">Release notes</span>
        <span className="text-xs">v2.4</span>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Faster sync</ItemTitle>
        <ItemDescription>Changes now reach every device in under a second.</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="text-xs">2 days ago</span>
      </ItemFooter>
    </Item>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Item variant="outline" className="max-w-3xl">
      <ItemContent>
        <ItemTitle>
          An_extremely_long_identifier_without_any_spaces_that_must_wrap_instead_of_overflowing_the_item
        </ItemTitle>
        <ItemDescription>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Review
        </Button>
        <Button size="sm">Approve</Button>
      </ItemActions>
    </Item>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Item variant="outline">
          <ItemContent>
            <ItemTitle>المصادقة الثنائية</ItemTitle>
            <ItemDescription>احمِ حسابك بخطوة ثانية عند تسجيل الدخول.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              تفعيل
            </Button>
          </ItemActions>
        </Item>
      </div>
    </PolymorphProvider>
  ),
};
