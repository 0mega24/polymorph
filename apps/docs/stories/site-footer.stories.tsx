import { SiteFooter } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/Site Footer",
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  args: {
    children: (
      <>
        <span>© 2026 Atlas</span>
        <nav className="flex flex-wrap gap-4">
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
          <a href="#status">Status</a>
        </nav>
      </>
    ),
  },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongContent: Story = {
  args: { children: <p>{"Footer text that keeps going and has to wrap. ".repeat(12)}</p> },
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
