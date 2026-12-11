import { Kbd, KbdGroup } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: { children: "K" },
} satisfies Meta<typeof Kbd>;

export default meta;
type Story = StoryObj<typeof meta>;

// Keys hide on touch screens by default, so each story wraps them in visible text.
export const Default: Story = {
  render: (args) => (
    <p>
      Search <Kbd {...args} />
    </p>
  ),
};

export const Group: Story = {
  render: () => (
    <p className="flex flex-wrap items-center gap-2">
      Open the command palette
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <span>+</span>
        <Kbd>Shift</Kbd>
        <span>+</span>
        <Kbd>P</Kbd>
      </KbdGroup>
    </p>
  ),
};

export const AlwaysShow: Story = {
  render: () => (
    <p className="flex flex-wrap items-center gap-2">
      Shown on touch screens too
      <Kbd alwaysShow>Esc</Kbd>
      <KbdGroup alwaysShow>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  ),
};

export const LongContent: Story = {
  render: () => (
    <p className="max-w-prose">
      Keys sit inline in running text without breaking the line height: press <Kbd>Tab</Kbd> to move to the next field,{" "}
      <Kbd>Shift</Kbd> <Kbd>Tab</Kbd> to go back, <Kbd>Enter</Kbd> to submit and <Kbd>Esc</Kbd> to close the dialog. On
      a phone the hints disappear and the sentence still reads as a description of the buttons on screen.
      <Kbd>Ctrl Alt Shift Page Down</Kbd>
    </p>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <p dir="rtl">
      بحث{" "}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  ),
};
