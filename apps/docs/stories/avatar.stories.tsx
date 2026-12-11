import { Avatar, AvatarFallback, AvatarImage, PolymorphProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Inline image so the story never depends on the network.
const PORTRAIT = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#6d5dfc"/><circle cx="20" cy="16" r="7" fill="#fff"/><rect x="8" y="26" width="24" height="14" rx="7" fill="#fff"/></svg>',
)}`;

export const Default: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src={PORTRAIT} alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  ),
};

export const Fallback: Story = {
  render: () => (
    <Avatar>
      <AvatarFallback>GH</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar className="size-6 text-xs">
        <AvatarFallback className="text-xs">XS</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src={PORTRAIT} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar className="size-12">
        <AvatarImage src={PORTRAIT} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar className="size-16 rounded-lg">
        <AvatarFallback className="rounded-lg text-lg">KJ</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const Stack: Story = {
  render: () => (
    <div className="flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background">
      {["AL", "GH", "KJ", "MH", "RF"].map((initials) => (
        <Avatar key={initials}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Avatar>
      <AvatarFallback>WWWWWW</AvatarFallback>
    </Avatar>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl" className="flex gap-3">
        <Avatar>
          <AvatarFallback>أ</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src={PORTRAIT} alt="آدا لوفليس" />
          <AvatarFallback>آل</AvatarFallback>
        </Avatar>
      </div>
    </PolymorphProvider>
  ),
};
