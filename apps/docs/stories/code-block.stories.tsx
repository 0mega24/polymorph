import { CodeBlock } from "@omega24/polymorph/site";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Code Block",
  component: CodeBlock,
  args: { "aria-label": "Install commands", children: "pnpm add @omega24/polymorph\npnpm dlx polymorph init" },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongContent: Story = {
  args: { children: `const value = ${"computeSomethingVeryLong(argument) + ".repeat(12)}0;` },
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
