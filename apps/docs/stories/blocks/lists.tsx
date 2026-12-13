import {
  Badge,
  Icon,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  PaginationControl,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  AppShell,
  AppShellHeader,
  AppShellMain,
} from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import { AssignBlock, CommandButton, InviteBlock } from "./frame.tsx";
import { BlockCard } from "./shared.tsx";

// The Blocks page is at its import limit, so the App frame blocks reach it through this file.
export { AssignBlock, CommandBlock, InviteBlock } from "./frame.tsx";

const NOTES = [
  { id: "n1", title: "Grace commented on Q3 plan", detail: "10 minutes ago", mention: false },
  { id: "n2", title: "Alan mentioned you in #launch", detail: "1 hour ago", mention: true },
  { id: "n3", title: "Deploy 482 finished", detail: "Yesterday", mention: false },
  { id: "n4", title: "Ada mentioned you in a review", detail: "Yesterday", mention: true },
] as const;

function NoteList({ mentionsOnly }: { mentionsOnly: boolean }): ReactElement {
  return (
    <ItemGroup>
      {NOTES.filter((note) => !mentionsOnly || note.mention).map((note) => (
        <Item key={note.id} size="sm">
          <ItemMedia variant="icon">
            <Icon name={note.mention ? "info" : "success"} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{note.title}</ItemTitle>
            <ItemDescription>{note.detail}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  );
}

export function NotificationsBlock(): ReactElement {
  return (
    <BlockCard title="Notifications" description="What happened while you were away.">
      <Tabs defaultValue="all">
        <TabsList aria-label="Notification filter">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="mentions">Mentions</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <NoteList mentionsOnly={false} />
        </TabsContent>
        <TabsContent value="mentions">
          <NoteList mentionsOnly />
        </TabsContent>
      </Tabs>
    </BlockCard>
  );
}

const ORDERS = [
  { id: "A-1024", status: "Paid", total: "$250.00" },
  { id: "A-1025", status: "Pending", total: "$150.00" },
  { id: "A-1026", status: "Refunded", total: "$350.00" },
  { id: "A-1027", status: "Paid", total: "$450.00" },
  { id: "A-1028", status: "Paid", total: "$90.00" },
  { id: "A-1029", status: "Pending", total: "$75.00" },
  { id: "A-1030", status: "Paid", total: "$610.00" },
  { id: "A-1031", status: "Refunded", total: "$40.00" },
  { id: "A-1032", status: "Paid", total: "$220.00" },
  { id: "A-1033", status: "Paid", total: "$130.00" },
  { id: "A-1034", status: "Pending", total: "$505.00" },
  { id: "A-1035", status: "Paid", total: "$85.00" },
] as const;
const STATUS = { Paid: "brand", Pending: "muted", Refunded: "signal" } as const;
const PAGE_SIZE = 4;

export function OrdersBlock(): ReactElement {
  const [page, setPage] = useState(1);
  const rows = ORDERS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <BlockCard title="Orders" description={`Page ${page} of ${ORDERS.length / PAGE_SIZE}`}>
      <Table scrollLabel="Orders">
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-end">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>
                <Badge variant={STATUS[order.status]}>{order.status}</Badge>
              </TableCell>
              <TableCell className="text-end">{order.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <PaginationControl
        aria-label="Order pages"
        count={ORDERS.length / PAGE_SIZE}
        page={page}
        onPageChange={setPage}
        labels={{ previous: "Back", next: "Next", more: "More pages" }}
      />
    </BlockCard>
  );
}

/** The App frame screen: a header with the command button, then the team invite, assign and orders blocks. */
export function AppFrameScreen(): ReactElement {
  return (
    <AppShell>
      <AppShellHeader className="items-center justify-between">
        <b>Acme</b>
        <CommandButton />
      </AppShellHeader>
      <AppShellMain className="grid gap-4">
        <InviteBlock />
        <AssignBlock />
        <OrdersBlock />
      </AppShellMain>
    </AppShell>
  );
}
