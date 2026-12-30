import {
  Badge,
  Button,
  Icon,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  Progress,
  Stat,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omega24/polymorph";
import { Price } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { usd } from "./format.ts";
import { BlockCard } from "./shared.tsx";

const TARGETS = [
  { name: "Emergency fund", saved: 3200, goal: 5000 },
  { name: "New laptop", saved: 900, goal: 1800 },
  { name: "Trip to Lisbon", saved: 450, goal: 2400 },
] as const;

export function SavingsBlock(): ReactElement {
  return (
    <BlockCard title="Savings targets" description="Progress toward each goal.">
      {TARGETS.map(({ name, saved, goal }) => {
        const percent = Math.round((saved * 100) / goal);
        return (
          <div key={name} className="grid gap-2">
            <Stat
              size="sm"
              labelPosition="top"
              value={usd(saved)}
              label={`${name}, goal ${usd(goal)}`}
              trend={`${percent}%`}
            />
            <Progress value={percent} aria-label={name} />
          </div>
        );
      })}
    </BlockCard>
  );
}

const TRANSACTIONS = [
  { id: "t1", title: "Coffee Corner", detail: "Card, today", amount: "-$4.80", status: "Done", icon: "arrow-right" },
  { id: "t2", title: "Salary", detail: "Transfer, Friday", amount: "+$3,400.00", status: "Done", icon: "arrow-left" },
  {
    id: "t3",
    title: "Rent",
    detail: "Standing order, Monday",
    amount: "-$1,150.00",
    status: "Pending",
    icon: "arrow-right",
  },
  {
    id: "t4",
    title: "Refund: headphones",
    detail: "Card, last week",
    amount: "+$89.00",
    status: "Pending",
    icon: "arrow-left",
  },
] as const;

export function TransactionsBlock(): ReactElement {
  return (
    <BlockCard title="Recent transactions" description="The last four movements on your account.">
      <ItemGroup>
        {TRANSACTIONS.map((row, index) => (
          <div key={row.id}>
            {index > 0 && <ItemSeparator />}
            <Item size="sm">
              <ItemMedia variant="icon">
                <Icon name={row.icon} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{row.title}</ItemTitle>
                <ItemDescription>{row.detail}</ItemDescription>
              </ItemContent>
              <ItemActions className="flex-col items-end gap-1">
                <Price className="*:data-[slot=price-amount]:text-base" amount={row.amount} />
                <Badge variant={row.status === "Done" ? "brand" : "muted"}>{row.status}</Badge>
              </ItemActions>
            </Item>
          </div>
        ))}
      </ItemGroup>
    </BlockCard>
  );
}

const FEES = [
  { name: "Network fee", amount: "$1.20" },
  { name: "Service fee (0.5%)", amount: "$6.42" },
  { name: "Currency conversion", amount: "$0.00" },
] as const;

export function ClaimableBlock(): ReactElement {
  return (
    <BlockCard title="Claimable balance" description="Rewards you can move to your account.">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Price amount="$1,284.50" note="available" />
        <Badge variant="brand">Ready</Badge>
      </div>
      <Table scrollLabel="Fees">
        <TableHeader>
          <TableRow>
            <TableHead>Fee</TableHead>
            <TableHead className="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {FEES.map((fee) => (
            <TableRow key={fee.name}>
              <TableCell>{fee.name}</TableCell>
              <TableCell className="text-end">{fee.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button>Claim balance</Button>
    </BlockCard>
  );
}
