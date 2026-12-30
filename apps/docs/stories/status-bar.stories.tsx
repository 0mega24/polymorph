import { StatusBar, StatusBarChip, StatusBarHints, StatusBarTab, StatusBarTabs } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/StatusBar",
  component: StatusBar,
} satisfies Meta<typeof StatusBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <StatusBar>
      <StatusBarChip>lidy</StatusBarChip>
      <StatusBarTabs aria-label="Sections">
        <StatusBarTab href="#home" current>
          0:home
        </StatusBarTab>
        <StatusBarTab href="#work">1:work</StatusBarTab>
        <StatusBarTab href="#notes">2:notes</StatusBarTab>
        <StatusBarTab href="#about">3:about</StatusBarTab>
      </StatusBarTabs>
      <StatusBarHints>? help</StatusBarHints>
    </StatusBar>
  ),
};
export const LongContent: Story = {
  render: () => (
    <div className="max-w-80">
      <StatusBar>
        <StatusBarChip>a long session name</StatusBarChip>
        <StatusBarTabs aria-label="Sections">
          <StatusBarTab href="#a" current>
            0:a tab with a long name
          </StatusBarTab>
          <StatusBarTab href="#b">1:another long tab name</StatusBarTab>
        </StatusBarTabs>
        <StatusBarHints>press ? for the list of keys</StatusBarHints>
      </StatusBar>
    </div>
  ),
};
export const RightToLeft: Story = {
  render: () => (
    <div dir="rtl">
      <StatusBar>
        <StatusBarChip>ليدي</StatusBarChip>
        <StatusBarTabs aria-label="الأقسام">
          <StatusBarTab href="#a" current>
            ٠:الرئيسية
          </StatusBarTab>
          <StatusBarTab href="#b">١:أعمال</StatusBarTab>
        </StatusBarTabs>
        <StatusBarHints>؟ مساعدة</StatusBarHints>
      </StatusBar>
    </div>
  ),
};
