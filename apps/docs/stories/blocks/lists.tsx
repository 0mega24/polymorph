import {
  Badge,
  Icon,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Kbd,
  KbdGroup,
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
} from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import { BlockCard } from "./shared.tsx";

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

const COMMANDS = [
  { label: "New project", keys: ["N"] },
  { label: "Open settings", keys: [",", "S"] },
  { label: "Invite a teammate", keys: ["I"] },
  { label: "Switch theme", keys: ["T"] },
  { label: "Sign out", keys: ["Q"] },
] as const;

export function CommandBlock(): ReactElement {
  const [query, setQuery] = useState("");
  const shown = COMMANDS.filter((command) => command.label.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <BlockCard title="Command bar" description="Type to filter the commands.">
      <InputGroup>
        <InputGroupInput
          aria-label="Search commands"
          placeholder="Search commands"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
        />
        <InputGroupAddon>
          <Icon name="search" className="size-4" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </InputGroupAddon>
      </InputGroup>
      <ItemGroup aria-live="polite">
        {shown.length === 0 && <p className="text-sm text-muted-foreground">No command matches.</p>}
        {shown.map((command) => (
          <Item key={command.label} size="sm">
            <ItemContent>
              <ItemTitle>{command.label}</ItemTitle>
            </ItemContent>
            <ItemActions className="basis-auto">
              <KbdGroup>
                {command.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </KbdGroup>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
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
