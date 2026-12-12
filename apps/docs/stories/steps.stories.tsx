import { PolymorphProvider, Steps, StepsItem } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Steps",
  component: Steps,
  args: { "aria-label": "Onboarding" },
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Steps {...args}>
      <StepsItem state="done">Account</StepsItem>
      <StepsItem state="current">Workspace</StepsItem>
      <StepsItem>Invite</StepsItem>
      <StepsItem>Launch</StepsItem>
    </Steps>
  ),
};

export const AllDone: Story = {
  render: (args) => (
    <Steps {...args}>
      <StepsItem state="done">Account</StepsItem>
      <StepsItem state="done">Workspace</StepsItem>
      <StepsItem state="done">Invite</StepsItem>
    </Steps>
  ),
};

export const WithLinks: Story = {
  render: (args) => (
    <Steps {...args}>
      <StepsItem state="done" asChild>
        <a href="#account">Account</a>
      </StepsItem>
      <StepsItem state="current" asChild>
        <a href="#workspace">Workspace</a>
      </StepsItem>
      <StepsItem asChild>
        <a href="#invite">Invite</a>
      </StepsItem>
    </Steps>
  ),
};

export const LongContent: Story = {
  render: (args) => (
    <Steps {...args}>
      <StepsItem state="done">Create your personal account</StepsItem>
      <StepsItem state="done">Verify the email address you used</StepsItem>
      <StepsItem state="current">Set up the shared team workspace</StepsItem>
      <StepsItem>Invite everybody who works with you</StepsItem>
      <StepsItem>Connect the billing details</StepsItem>
      <StepsItem>Review the settings and launch</StepsItem>
    </Steps>
  ),
};

export const RightToLeft: Story = {
  render: (args) => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Steps {...args} aria-label="التسجيل">
          <StepsItem state="done">الحساب</StepsItem>
          <StepsItem state="current">مساحة العمل</StepsItem>
          <StepsItem>الدعوة</StepsItem>
        </Steps>
      </div>
    </PolymorphProvider>
  ),
};
