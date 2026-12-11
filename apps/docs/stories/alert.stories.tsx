import { Alert, AlertDescription, AlertTitle, Icon, PolymorphProvider } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Alert",
  component: Alert,
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Alert className="max-w-xl">
      <Icon name="info" />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="max-w-xl">
      <Icon name="error" />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        <p>Your card was declined. Check the details and try again.</p>
        <ul className="list-inside list-disc text-sm">
          <li>Card number</li>
          <li>Expiry date</li>
        </ul>
      </AlertDescription>
    </Alert>
  ),
};

export const WithoutIcon: Story = {
  render: () => (
    <Alert className="max-w-xl">
      <AlertTitle>Saved</AlertTitle>
      <AlertDescription>Your changes are live.</AlertDescription>
    </Alert>
  ),
};

export const TitleOnly: Story = {
  render: () => (
    <Alert className="max-w-xl">
      <Icon name="success" />
      <AlertTitle>Your profile is complete.</AlertTitle>
    </Alert>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Alert variant="destructive">
      <Icon name="warning" />
      <AlertTitle>
        A very long alert title that keeps going so it has to wrap onto several lines on a phone screen
      </AlertTitle>
      <AlertDescription>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. https://example.com/a/very/long/url/without/any/natural/break/points/that/must/wrap/anyway
      </AlertDescription>
    </Alert>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Alert>
          <Icon name="info" />
          <AlertTitle>تنبيه</AlertTitle>
          <AlertDescription>يمكنك إضافة المكونات إلى تطبيقك باستخدام سطر الأوامر.</AlertDescription>
        </Alert>
      </div>
    </PolymorphProvider>
  ),
};
