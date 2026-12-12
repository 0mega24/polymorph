// The measured cases: one realistic instance of each part as polymorph and as the floor fixture, and the typical user
// action for it. Every metric (size, SSR, browser, memory, profile) reads this list.
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { FloorMenu } from "./floor/floor-menu.tsx";
import { FloorTabs } from "./floor/floor-tabs.tsx";
import {
  FloorAccordion,
  FloorBadge,
  FloorButton,
  FloorCard,
  FloorCheckbox,
  FloorDialog,
  FloorField,
  FloorItem,
  FloorSwitch,
} from "./floor/floor.tsx";
import { pressing, typing } from "./interact.ts";
import { PolymorphField } from "./polymorph-field.tsx";

export type Case = {
  readonly name: string;
  /** The `tools/bundle/entries/<entry>.ts` name. */
  readonly entry: string;
  readonly Polymorph: () => ReactElement;
  readonly Floor: () => ReactElement;
  readonly interact?: (root: HTMLElement) => Promise<void> | void;
};

const ACCORDION = ["Is it accessible?", "Is it styled?", "Is it animated?"] as const;
const TABS = ["Account", "Password", "Billing"] as const;
const MENU = ["Profile", "Billing", "Settings", "Log out"] as const;

export const cases: readonly Case[] = [
  { name: "button", entry: "button", Polymorph: () => <Button>Save changes</Button>, Floor: FloorButton },
  { name: "badge", entry: "badge", Polymorph: () => <Badge>New</Badge>, Floor: FloorBadge },
  {
    name: "card",
    entry: "card",
    Polymorph: () => (
      <Card>
        <CardHeader>
          <CardTitle>Monthly report</CardTitle>
          <CardDescription>Revenue and traffic for May.</CardDescription>
        </CardHeader>
        <CardContent>Revenue grew by 12 percent.</CardContent>
      </Card>
    ),
    Floor: FloorCard,
  },
  {
    name: "item",
    entry: "item",
    Polymorph: () => (
      <Item variant="outline">
        <ItemMedia variant="icon">A</ItemMedia>
        <ItemContent>
          <ItemTitle>Ada Lovelace</ItemTitle>
          <ItemDescription>Last seen two hours ago.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button>Open</Button>
        </ItemActions>
      </Item>
    ),
    Floor: FloorItem,
  },
  {
    name: "field",
    entry: "field",
    Polymorph: PolymorphField,
    Floor: FloorField,
    interact: typing,
  },
  {
    name: "checkbox",
    entry: "checkbox",
    Polymorph: () => <Checkbox aria-label="Accept the terms" />,
    Floor: FloorCheckbox,
    interact: pressing('[role="checkbox"], input[type="checkbox"]'),
  },
  {
    name: "switch",
    entry: "switch",
    Polymorph: () => <Switch aria-label="Airplane mode" />,
    Floor: FloorSwitch,
    interact: pressing('[role="switch"]'),
  },
  {
    name: "tabs",
    entry: "tabs",
    Polymorph: () => (
      <Tabs defaultValue="Account">
        <TabsList aria-label="Settings">
          {TABS.map((label) => (
            <TabsTrigger key={label} value={label}>
              {label}
            </TabsTrigger>
          ))}
        </TabsList>
        {TABS.map((label) => (
          <TabsContent key={label} value={label}>
            {label} panel
          </TabsContent>
        ))}
      </Tabs>
    ),
    Floor: FloorTabs,
    interact: pressing('[role="tab"]', 1),
  },
  {
    name: "accordion",
    entry: "accordion",
    Polymorph: () => (
      <Accordion type="single" collapsible>
        {ACCORDION.map((title) => (
          <AccordionItem key={title} value={title}>
            <AccordionTrigger>{title}</AccordionTrigger>
            <AccordionContent>Yes. It follows the native details pattern.</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    ),
    Floor: FloorAccordion,
    interact: pressing("button[aria-expanded], summary", 1),
  },
  {
    name: "dialog",
    entry: "dialog",
    Polymorph: () => (
      <Dialog>
        <DialogTrigger>Edit profile</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Change your name.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    ),
    Floor: FloorDialog,
    interact: pressing("button"),
  },
  {
    name: "dropdown-menu",
    entry: "dropdown-menu",
    Polymorph: () => (
      <DropdownMenu>
        <DropdownMenuTrigger>Options</DropdownMenuTrigger>
        <DropdownMenuContent>
          {MENU.map((label) => (
            <DropdownMenuItem key={label}>{label}</DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    Floor: FloorMenu,
    interact: pressing("button"),
  },
];

/** Floor parts with state in JS: they have no zero-JS (`html`) variant. */
export const needsJs: ReadonlySet<string> = new Set(["tabs", "dropdown-menu"]);
