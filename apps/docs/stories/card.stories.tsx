import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Card",
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

function PlanCard({ title, description, body }: { title: string; description: string; body: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm">{body}</p>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost">Cancel</Button>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  );
}

export const Default: Story = {
  render: () => (
    <div className="max-w-md">
      <PlanCard
        title="Pro plan"
        description="Billed monthly"
        body="Unlimited projects, 10 GB of storage and priority support."
      />
    </div>
  ),
};

export const Simple: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>3.2 GB of 10 GB used</CardDescription>
      </CardHeader>
    </Card>
  ),
};

export const WithBorders: Story = {
  render: () => (
    <Card className="max-w-md">
      <CardHeader className="border-b">
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what we email you about.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">Weekly summary, security alerts and product news.</CardContent>
      <CardFooter className="border-t">
        <Button className="w-full">Save preferences</Button>
      </CardFooter>
    </Card>
  ),
};

/** A responsive grid: one column on phones, as many as fit on 1440p and 4K. */
export const Grid: Story = {
  render: () => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-4">
      {["Starter", "Pro", "Team", "Business", "Enterprise", "Education"].map((name) => (
        <PlanCard
          key={name}
          title={name}
          description="Billed yearly"
          body="Everything in the previous tier, plus more."
        />
      ))}
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <div className="max-w-md">
      <PlanCard
        title="A very long card title that keeps going well past the width of a phone screen without any natural break"
        description="Supercalifragilisticexpialidocious-descriptions-without-spaces-must-wrap-instead-of-overflowing"
        body="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      />
    </div>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl" className="max-w-md">
        <PlanCard
          title="الخطة الاحترافية"
          description="تُدفع شهرياً"
          body="مشاريع غير محدودة ومساحة تخزين ودعم ذو أولوية."
        />
      </div>
    </PolymorphProvider>
  ),
};

export const Shot: Story = {
  render: () => (
    <Card variant="shot" className="max-w-md">
      <CardHeader>
        <CardTitle>Release 2.4</CardTitle>
        <CardDescription>A framed screenshot: hairline in every shape</CardDescription>
      </CardHeader>
      <CardContent>3 tickets, 1 blocked.</CardContent>
    </Card>
  ),
};

export const Featured: Story = {
  render: () => (
    <div className="max-w-md p-4">
      <Card variant="featured">
        <CardHeader>
          <CardTitle>Team · most popular</CardTitle>
        </CardHeader>
        <CardContent>The outline sits at the preset&apos;s offset.</CardContent>
      </Card>
    </div>
  ),
};
