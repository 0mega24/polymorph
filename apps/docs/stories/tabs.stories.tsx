import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  PolymorphProvider,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function Panel({ title, text }: { title: string; text: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{text}</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">Make changes here, then save.</CardContent>
    </Card>
  );
}

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account" className="max-w-lg">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Panel title="Account" text="Update your name and email." />
      </TabsContent>
      <TabsContent value="password">
        <Panel title="Password" text="Change your password." />
      </TabsContent>
      <TabsContent value="billing">
        <Panel title="Billing" text="Manage your plan." />
      </TabsContent>
    </Tabs>
  ),
};

const sections = [
  "Overview",
  "Analytics",
  "Reports",
  "Notifications",
  "Integrations",
  "Team members",
  "Billing and invoices",
  "Security",
  "Advanced settings",
];

/** More tabs than fit on a phone: the list scrolls sideways with snapping instead of overflowing the page. */
export const ManyTabs: Story = {
  render: () => (
    <Tabs defaultValue="Overview">
      <TabsList aria-label="Sections">
        {sections.map((section) => (
          <TabsTrigger key={section} value={section}>
            {section}
          </TabsTrigger>
        ))}
      </TabsList>
      {sections.map((section) => (
        <TabsContent key={section} value={section}>
          <Panel title={section} text={`Everything about ${section.toLowerCase()}.`} />
        </TabsContent>
      ))}
    </Tabs>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Tabs defaultValue="general" orientation="vertical" className="max-w-2xl">
      <TabsList aria-label="Preferences">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="appearance">Appearance</TabsTrigger>
        <TabsTrigger value="privacy">Privacy</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <Panel title="General" text="Language and region." />
      </TabsContent>
      <TabsContent value="appearance">
        <Panel title="Appearance" text="Theme and density." />
      </TabsContent>
      <TabsContent value="privacy">
        <Panel title="Privacy" text="Who can see your activity." />
      </TabsContent>
    </Tabs>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Tabs defaultValue="long" className="max-w-lg">
      <TabsList aria-label="Long labels">
        <TabsTrigger value="long">A tab with a much longer label than usual</TabsTrigger>
        <TabsTrigger value="other">Another fairly long label</TabsTrigger>
      </TabsList>
      <TabsContent value="long">
        <Panel
          title="Long label"
          text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
      </TabsContent>
      <TabsContent value="other">
        <Panel title="Other" text="Short." />
      </TabsContent>
    </Tabs>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Tabs defaultValue="account" className="max-w-lg">
          <TabsList aria-label="الإعدادات">
            <TabsTrigger value="account">الحساب</TabsTrigger>
            <TabsTrigger value="password">كلمة المرور</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Panel title="الحساب" text="حدّث اسمك وبريدك الإلكتروني." />
          </TabsContent>
          <TabsContent value="password">
            <Panel title="كلمة المرور" text="غيّر كلمة المرور." />
          </TabsContent>
        </Tabs>
      </div>
    </PolymorphProvider>
  ),
};
