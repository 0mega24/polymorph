import {
  Avatar,
  AvatarFallback,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  Icon,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
  RadioGroup,
  RadioGroupItem,
  Switch,
} from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "../in-story.tsx";
import { BlockCard } from "./shared.tsx";

const ROLES = ["Owner", "Admin", "Member"] as const;
type Role = (typeof ROLES)[number];

const MEMBERS = [
  { name: "Ada Lovelace", team: "Engineering", initials: "AL", role: "Owner" },
  { name: "Grace Hopper", team: "Product", initials: "GH", role: "Admin" },
  { name: "Alan Turing", team: "Research", initials: "AT", role: "Member" },
] as const;

function RoleMenu({ name, first, container }: { name: string; first: Role; container: HTMLElement }): ReactElement {
  const [role, setRole] = useState<Role>(first);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" aria-label={`Role of ${name}: ${role}`}>
          {role}
          <Icon name="chevron-down" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" container={container}>
        <DropdownMenuRadioGroup
          value={role}
          onValueChange={(next) => {
            setRole(ROLES.find((option) => option === next) ?? role);
          }}
        >
          {ROLES.map((option) => (
            <DropdownMenuRadioItem key={option} value={option}>
              {option}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

type Member = (typeof MEMBERS)[number];

function MemberRow({ member, container }: { member: Member; container: HTMLElement }): ReactElement {
  return (
    <Item size="sm">
      <ItemMedia>
        <Avatar>
          <AvatarFallback>{member.initials}</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{member.name}</ItemTitle>
        <ItemDescription>{member.team}</ItemDescription>
      </ItemContent>
      <ItemActions className="basis-auto">
        <RoleMenu name={member.name} first={member.role} container={container} />
      </ItemActions>
    </Item>
  );
}

export function TeamBlock(): ReactElement {
  return (
    <BlockCard title="Team members" description="Change what each person can do.">
      <InStory>
        {(container) => (
          <ItemGroup>
            {MEMBERS.map((member) => (
              <MemberRow key={member.name} member={member} container={container} />
            ))}
          </ItemGroup>
        )}
      </InStory>
    </BlockCard>
  );
}

const TOGGLES = [
  { id: "digest", label: "Weekly digest" },
  { id: "news", label: "Product news" },
] as const;

export function PreferencesBlock(): ReactElement {
  const [on, setOn] = useState<Record<string, boolean>>({ digest: true, news: false });
  const [density, setDensity] = useState("comfortable");
  return (
    <BlockCard title="Preferences" description="Email and display settings.">
      {TOGGLES.map(({ id, label }) => (
        <Field key={id} orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={`prefs-${id}`}>{label}</FieldLabel>
            <FieldDescription>
              {label}: {on[id] === true ? "on" : "off"}
            </FieldDescription>
          </FieldContent>
          <Switch
            id={`prefs-${id}`}
            checked={on[id] === true}
            onCheckedChange={(checked) => {
              setOn({ ...on, [id]: checked });
            }}
          />
        </Field>
      ))}
      <RadioGroup aria-label="Density" value={density} onValueChange={setDensity}>
        {["comfortable", "compact"].map((value) => (
          <Field key={value} orientation="horizontal">
            <RadioGroupItem value={value} id={`prefs-density-${value}`} />
            <FieldLabel htmlFor={`prefs-density-${value}`} className="capitalize">
              {value}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </BlockCard>
  );
}

export function EmptyBlock(): ReactElement {
  return (
    <BlockCard title="Projects" description="Everything you are working on.">
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Icon name="plus" />
          </EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>Create your first project to see it here.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>Create project</Button>
        </EmptyContent>
      </Empty>
    </BlockCard>
  );
}
