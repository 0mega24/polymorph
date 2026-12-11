import { SidebarLayout, Stack } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Layout/SidebarLayout",
  component: SidebarLayout,
} satisfies Meta<typeof SidebarLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

const sidebar = (
  <aside className="rounded-md border p-4">
    <Stack gap="sm">
      <strong>Settings</strong>
      <span>Profile</span>
      <span>Notifications</span>
      <span>Billing</span>
    </Stack>
  </aside>
);

const content = (text: string) => <div className="rounded-md border p-4">{text}</div>;

const PROSE =
  "The content takes all the space the sidebar leaves. When that would make it narrower than half the layout, the sidebar wraps above it instead, with no breakpoint involved: the same component works in a phone, a split-screen window and a 4K monitor.";

export const Default: Story = {
  render: (args) => (
    <SidebarLayout {...args}>
      {sidebar}
      {content(PROSE)}
    </SidebarLayout>
  ),
};

export const End: Story = {
  args: { side: "end" },
  render: (args) => (
    <SidebarLayout {...args}>
      {content(PROSE)}
      {sidebar}
    </SidebarLayout>
  ),
};

export const Widths: Story = {
  render: () => (
    <Stack gap="xl">
      {(["sm", "md", "lg"] as const).map((width) => (
        <SidebarLayout key={width} width={width}>
          {sidebar}
          {content(`width="${width}"`)}
        </SidebarLayout>
      ))}
    </Stack>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <SidebarLayout {...args}>
      {sidebar}
      {content(Array.from({ length: 6 }, () => PROSE).join(" "))}
    </SidebarLayout>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <div dir="rtl">
      <SidebarLayout {...args}>
        <aside className="rounded-md border p-4">الإعدادات</aside>
        {content("يأخذ المحتوى المساحة المتبقية، وينتقل الشريط الجانبي إلى الأعلى عندما يضيق المكان.")}
      </SidebarLayout>
    </div>
  ),
};
