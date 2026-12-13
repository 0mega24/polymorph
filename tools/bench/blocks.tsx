// The Blocks page of the docs ("Demo/Blocks", story All): twelve blocks built from library parts, no floor version.
import type { ReactElement } from "react";

import { BuyBlock, PayoutBlock, SignInBlock } from "../../apps/docs/stories/blocks/forms.tsx";
import { CommandBlock, NotificationsBlock, OrdersBlock } from "../../apps/docs/stories/blocks/lists.tsx";
import { ClaimableBlock, SavingsBlock, TransactionsBlock } from "../../apps/docs/stories/blocks/money.tsx";
import { EmptyBlock, PreferencesBlock, TeamBlock } from "../../apps/docs/stories/blocks/people.tsx";

export function BlocksPage(): ReactElement {
  return (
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
      <NotificationsBlock />
      <CommandBlock />
      <OrdersBlock />
    </main>
  );
}
