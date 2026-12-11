import {
  Avatar,
  AvatarFallback,
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Icon,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Components/Empty",
  component: Empty,
} satisfies Meta<typeof Empty>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon name="search" />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>You haven&apos;t created any projects. Start by creating your first one.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap justify-center gap-2">
          <Button>Create project</Button>
          <Button variant="outline">Import</Button>
        </div>
      </EmptyContent>
    </Empty>
  ),
};

export const WithAvatar: Story = {
  render: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <Avatar className="size-12">
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>User offline</EmptyTitle>
        <EmptyDescription>Leave a message and they&apos;ll see it next time they sign in.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">Leave a message</Button>
      </EmptyContent>
    </Empty>
  ),
};

export const InBackground: Story = {
  render: () => (
    <Empty className="min-h-80 bg-muted/50">
      <EmptyHeader>
        <EmptyTitle>Nothing to review</EmptyTitle>
        <EmptyDescription>New pull requests will show up here.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon name="warning" />
        </EmptyMedia>
        <EmptyTitle>A_very_long_title_without_spaces_that_must_wrap_instead_of_overflowing</EmptyTitle>
        <EmptyDescription>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Empty className="border">
          <EmptyHeader>
            <EmptyTitle>لا توجد مشاريع بعد</EmptyTitle>
            <EmptyDescription>ابدأ بإنشاء مشروعك الأول.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>إنشاء مشروع</Button>
          </EmptyContent>
        </Empty>
      </div>
    </PolymorphProvider>
  ),
};
