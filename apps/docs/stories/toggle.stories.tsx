import { Icon, Toggle } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Toggle",
  component: Toggle,
  args: { children: "Bold", "aria-label": "Bold" },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Pressed: Story = { args: { defaultPressed: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { variant: "outline", "aria-invalid": true } };

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle {...args} size="sm" />
      <Toggle {...args} size="md" />
      <Toggle {...args} size="lg" />
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle aria-label="Bookmark" variant="outline">
        <Icon name="plus" />
      </Toggle>
      <Toggle variant="outline" defaultPressed>
        <Icon name="check" />
        Done
      </Toggle>
    </div>
  ),
};

export const LongContent: Story = {
  args: { children: "Show hidden files and folders", "aria-label": undefined, variant: "outline" },
};
