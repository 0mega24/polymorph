import { Button, Spinner } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Spinner {...args} className="size-3" />
      <Spinner {...args} />
      <Spinner {...args} className="size-6" />
      <Spinner {...args} className="size-8 text-primary" />
    </div>
  ),
};

export const InButton: Story = {
  render: (args) => (
    <Button disabled>
      <Spinner {...args} label="Saving" />
      Save
    </Button>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <div className="flex max-w-md items-start gap-2">
      <Spinner {...args} className="mt-1" label="Importing" />
      <p>
        Importing 2,400 contacts from your address book. This can take a minute on a slow connection; you can leave this
        page and the import will carry on in the background.
      </p>
    </div>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl" className="flex items-center gap-2">
      <Spinner {...args} label="جارٍ التحميل" />
      <span>جارٍ التحميل</span>
    </div>
  ),
};
