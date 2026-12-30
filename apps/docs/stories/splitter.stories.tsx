import { Splitter } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

const meta = {
  title: "Components/Splitter",
  component: Splitter,
  args: {
    label: "Resize folders",
    paneLabels: ["Folders", "Files"],
    className: "h-80 rounded-lg border",
    children: [null, null],
  },
} satisfies Meta<typeof Splitter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Splitter {...args}>
      <p className="p-4">Folders</p>
      <p className="p-4">Files in the selected folder</p>
    </Splitter>
  ),
};

function LimitsDemo({ label, className }: { label: string; className: string | undefined }): ReactElement {
  const [size, setSize] = useState(25);
  return (
    <>
      <Splitter
        label={label}
        paneLabels={["Folders", "Files"]}
        className={className}
        defaultSize={25}
        min={20}
        max={40}
        onSizeChange={setSize}
      >
        <p className="p-4">Between 20 and 40 percent</p>
        <p className="p-4">The rest</p>
      </Splitter>
      <output className="mt-2 block text-sm">{size}%</output>
    </>
  );
}

export const Limits: Story = {
  render: (args) => <LimitsDemo label={args.label} className={args.className} />,
};

const unbroken = "A_very_long_unbroken_file_name_for_the_quarterly_board_report_version_twelve_final.pdf";

export const LongContent: Story = {
  render: (args) => (
    <Splitter {...args}>
      <p className="p-4">{unbroken} and text that wraps over several lines on a phone screen.</p>
      <p className="p-4">{unbroken.toUpperCase()} and more text that wraps over several lines.</p>
    </Splitter>
  ),
};

export const RightToLeft: Story = {
  args: { label: "تغيير حجم المجلدات", paneLabels: ["المجلدات", "الملفات"] },
  render: (args) => (
    <div dir="rtl">
      <Splitter {...args}>
        <p className="p-4">المجلدات</p>
        <p className="p-4">الملفات في المجلد المحدد</p>
      </Splitter>
    </div>
  ),
};
