import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  Separator,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { PEOPLE } from "../../data.ts";
import type { Person } from "../../data.ts";
import { useTasks } from "../../tasks.ts";

function PersonItem({ person, open }: { person: Person; open: number }): ReactElement {
  return (
    <Item size="sm">
      <ItemMedia>
        <Avatar>
          <AvatarFallback>{person.initials}</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{person.name}</ItemTitle>
        <ItemDescription>
          {person.role} · {open} open
        </ItemDescription>
      </ItemContent>
    </Item>
  );
}

export function TeamCard(): ReactElement {
  const open = useTasks().filter((task) => task.status !== "done");
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team</CardTitle>
        <CardDescription>Open tasks per person</CardDescription>
      </CardHeader>
      <CardContent>
        <ItemGroup>
          {PEOPLE.map((person) => (
            <PersonItem key={person.id} person={person} open={open.filter((task) => task.owner === person.id).length} />
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

export function IncidentsCard(): ReactElement {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Incidents</CardTitle>
      </CardHeader>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No open incidents</EmptyTitle>
            <EmptyDescription>Nothing has paged the team in 12 days.</EmptyDescription>
          </EmptyHeader>
          <Separator />
          <Button variant="outline" size="sm">
            View history
          </Button>
        </Empty>
      </CardContent>
    </Card>
  );
}
