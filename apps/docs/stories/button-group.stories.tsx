import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  Input,
  NativeSelect,
  NativeSelectOption,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/Button Group",
  component: ButtonGroup,
  args: { "aria-label": "Message actions" },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Vertical: Story = { args: { orientation: "vertical" } };
export const Disabled: Story = { args: { disabled: true } };

export const WithSeparator: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Clipboard">
      <Button>Copy</Button>
      <ButtonGroupSeparator className="bg-primary-foreground/30" />
      <Button>Paste</Button>
    </ButtonGroup>
  ),
};

export const WithInput: Story = {
  render: () => (
    <ButtonGroup aria-label="Search" className="w-full max-w-md">
      <ButtonGroupText asChild>
        <label htmlFor="group-search">Find</label>
      </ButtonGroupText>
      <Input id="group-search" placeholder="Search messages…" />
      <Button variant="outline">Go</Button>
    </ButtonGroup>
  ),
};

export const Nested: Story = {
  render: () => (
    <ButtonGroup aria-label="Pagination">
      <ButtonGroup aria-label="Pages">
        <Button variant="outline">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Currency">
        <NativeSelect aria-label="Currency" className="rounded-s-none">
          <NativeSelectOption>USD</NativeSelectOption>
          <NativeSelectOption>EUR</NativeSelectOption>
        </NativeSelect>
      </ButtonGroup>
    </ButtonGroup>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <ButtonGroup {...args} aria-label="Editor">
      {["Undo", "Redo", "Cut", "Copy", "Paste", "Select all", "Find and replace", "Preferences"].map((label) => (
        <Button key={label} variant="outline">
          {label}
        </Button>
      ))}
    </ButtonGroup>
  ),
};

export const RTL: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
