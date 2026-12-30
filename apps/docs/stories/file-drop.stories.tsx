import { FileDrop } from "@omega24/polymorph/inputs";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Forms/File Drop",
  component: FileDrop,
  args: {
    name: "cover",
    accept: "image/*",
    label: "Drop an image here or choose a file",
    hint: "PNG or JPG, up to 5 MB",
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileDrop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Multiple: Story = { args: { multiple: true, label: "Drop images here or choose files" } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { args: { "aria-invalid": true } };

export const LongContent: Story = {
  decorators: [
    (Story) => (
      <div className="max-w-48">
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Drop the attachments for this very long support request here, or choose them from your device",
    hint: "Documents, spreadsheets, images and archives are accepted, up to 25 MB for each file and 100 MB in total",
  },
};

export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl" className="max-w-md">
        <Story />
      </div>
    ),
  ],
  args: { label: "أسقط الصور هنا أو اختر ملفات", hint: "PNG أو JPG، حتى 5 ميغابايت", multiple: true },
};
