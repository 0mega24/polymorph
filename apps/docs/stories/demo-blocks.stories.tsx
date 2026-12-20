import { Toaster } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement, ReactNode } from "react";

import {
  ActivityBlock,
  ApiKeyBlock,
  ContentBlock,
  ContentEditorBlock,
  InvoiceBlock,
  MonitoringBlock,
  OnboardingBlock,
  PlanBlock,
} from "./blocks/admin.tsx";
import { SignUpBlock, TwoFactorBlock } from "./blocks/auth.tsx";
import { CalendarBlock } from "./blocks/dates.tsx";
import { FilesBlock } from "./blocks/files.tsx";
import { BuyBlock, PayoutBlock, SignInBlock } from "./blocks/forms.tsx";
import {
  AppFrameScreen,
  AssignBlock,
  CommandBlock,
  InviteBlock,
  NotificationsBlock,
  OrdersBlock,
} from "./blocks/lists.tsx";
import { ClaimableBlock, SavingsBlock, TransactionsBlock } from "./blocks/money.tsx";
import { OverlaysBlock } from "./blocks/overlays.tsx";
import { EmptyBlock, PreferencesBlock, TeamBlock } from "./blocks/people.tsx";

// Real-world blocks built only from library parts and theme tokens, so the toolbar's preset and theme change them all.
const meta = {
  title: "Demo/Blocks",
  tags: ["page"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** One block, centred in a full-width main. */
function Solo({ children }: { children: ReactNode }): ReactElement {
  return (
    <main className="flex justify-center">
      <div className="w-full max-w-md">{children}</div>
    </main>
  );
}

const solo = (block: ReactNode): Story => ({ render: () => <Solo>{block}</Solo> });

export const PayoutThreshold: Story = solo(<PayoutBlock />);
export const SavingsTargets: Story = solo(<SavingsBlock />);
export const BuyForm: Story = solo(<BuyBlock />);
export const RecentTransactions: Story = solo(<TransactionsBlock />);
export const EmptyState: Story = solo(<EmptyBlock />);
export const ClaimableBalance: Story = solo(<ClaimableBlock />);
export const Preferences: Story = solo(<PreferencesBlock />);
export const TeamMembers: Story = solo(<TeamBlock />);
export const SignInCard: Story = solo(<SignInBlock />);
export const SignUp: Story = solo(<SignUpBlock />);
export const TwoFactor: Story = solo(<TwoFactorBlock />);
export const Notifications: Story = solo(<NotificationsBlock />);
export const CommandBar: Story = solo(<CommandBlock />);
export const Orders: Story = solo(<OrdersBlock />);
export const Overlays: Story = solo(<OverlaysBlock />);
export const CalendarScreen: Story = solo(<CalendarBlock />);
export const PlanAndUsage: Story = solo(<PlanBlock />);
export const ApiKey: Story = solo(<ApiKeyBlock />);
export const LatestInvoice: Story = solo(<InvoiceBlock />);
export const GetStarted: Story = solo(<OnboardingBlock />);
export const Content: Story = solo(<ContentBlock />);
export const Activity: Story = solo(<ActivityBlock />);
export const ContentEditor: Story = solo(
  <>
    <ContentEditorBlock />
    <Toaster />
  </>,
);

/** The two-pane file explorer is too wide for a masonry column, so it is a full-width screen of its own. */
export const Files: Story = {
  render: () => (
    <main>
      <FilesBlock />
    </main>
  ),
};
export const Monitoring: Story = solo(<MonitoringBlock />);
export const TeamInvite: Story = solo(<InviteBlock />);
export const AssignOrder: Story = solo(<AssignBlock />);

/** Every block in a CSS-columns masonry: one column on a phone, up to four on a wide screen. */
export const All: Story = {
  render: () => (
    <main className="columns-1 gap-4 sm:columns-2 lg:columns-3 min-[100rem]:columns-4">
      <PayoutBlock />
      <SavingsBlock />
      <BuyBlock />
      <TransactionsBlock />
      <EmptyBlock />
      <ClaimableBlock />
      <PreferencesBlock />
      <TeamBlock />
      <SignInBlock />
      <SignUpBlock />
      <TwoFactorBlock />
      <NotificationsBlock />
      <CommandBlock />
      <InviteBlock />
      <AssignBlock />
      <OrdersBlock />
      <CalendarBlock />
      <OverlaysBlock />
      <PlanBlock />
      <ApiKeyBlock />
      <InvoiceBlock />
      <OnboardingBlock />
      <ContentBlock />
      <ActivityBlock />
      <ContentEditorBlock />
      {/* No MonitoringBlock: All is at the 30 s presets limit; the solo Monitoring story keeps every check. */}
      <Toaster />
    </main>
  ),
};

/** The four billing blocks in the masonry columns. */
export const SettingsAndBilling: Story = {
  render: () => (
    <main className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      <PlanBlock />
      <ApiKeyBlock />
      <InvoiceBlock />
      <OnboardingBlock />
    </main>
  ),
};

/** The app frame: a header with the command button over the invite, assign and orders blocks. */
export const AppFrame: Story = { render: () => <AppFrameScreen /> };

/** Five blocks in three columns, 1024px wide: the README image. Not a full-width page, so it drops the `page` tag. */
export const Hero: Story = {
  tags: ["!page"],
  render: () => (
    <main className="w-5xl max-w-full columns-1 gap-4 sm:columns-2 lg:columns-3">
      <PayoutBlock />
      <TeamBlock />
      <SavingsBlock />
      <PreferencesBlock />
      <ClaimableBlock />
    </main>
  ),
};
