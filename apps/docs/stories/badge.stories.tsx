import { Badge } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Badge" },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Secondary: Story = { args: { variant: "secondary" } };
export const Destructive: Story = { args: { variant: "destructive" } };
export const Outline: Story = { args: { variant: "outline" } };

export const AsLink: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-4">
      <Badge {...args} asChild>
        <a href="#react">React</a>
      </Badge>
      <Badge {...args} asChild variant="outline">
        <a href="#tailwind">Tailwind CSS</a>
      </Badge>
    </div>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <div className="flex max-w-full flex-col items-start gap-2">
      <Badge {...args}>A badge with far more text than a badge should hold, clipped to its container</Badge>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 24 }, (_, index) => (
          <Badge key={index} {...args} variant={index % 2 === 0 ? "secondary" : "outline"}>{`Tag ${index + 1}`}</Badge>
        ))}
      </div>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" className="flex gap-2">
      <Badge {...args}>جديد</Badge>
      <Badge {...args} variant="outline">
        تجريبي
      </Badge>
    </div>
  ),
};
export const Brand: Story = { args: { variant: "brand" } };
export const Signal: Story = { args: { variant: "signal" } };
export const Muted: Story = { args: { variant: "muted" } };
