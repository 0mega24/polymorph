import { Button, Field, FieldLabel, KbdGroup, Kbd } from "@omega24/polymorph";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, MultiSelect } from "@omega24/polymorph/inputs";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "@omega24/polymorph/workspace";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "../in-story.tsx";
import { BlockCard } from "./shared.tsx";

const PAGES = ["Orders", "Customers", "Invoices", "Settings"];
const ACTIONS = [
  { label: "New order", keys: ["Ctrl", "N"] },
  { label: "Invite a teammate", keys: ["Ctrl", "I"] },
  { label: "Switch theme", keys: ["Ctrl", "T"] },
  { label: "Sign out", keys: ["Ctrl", "Q"] },
];

type PaletteProps = { open: boolean; onOpenChange: (open: boolean) => void; container: HTMLElement };

function Palette({ open, onOpenChange, container }: PaletteProps): ReactElement {
  const close = (): void => {
    onOpenChange(false);
  };
  return (
    <Command open={open} onOpenChange={onOpenChange} label="Command palette" shortcut="mod+k" container={container}>
      <CommandInput placeholder="Search commands" aria-label="Search commands" />
      <CommandList emptyText="No command matches.">
        <CommandGroup label="Go to">
          {PAGES.map((page) => (
            <CommandItem key={page} asChild textValue={page}>
              <a href={`#${page.toLowerCase()}`} onClick={close}>
                {page}
              </a>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup label="Actions">
          {ACTIONS.map((action) => (
            <CommandItem key={action.label} keys={action.keys} onSelect={close}>
              {action.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

/** A button that opens the command palette; Ctrl or ⌘ + K opens it too. Only one per page: each has a shortcut. */
export function CommandButton(): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <InStory>
      {(container) => (
        <>
          <Button
            variant="outline"
            onClick={() => {
              setOpen(true);
            }}
          >
            Search commands
            <KbdGroup>
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
          <Palette open={open} onOpenChange={setOpen} container={container} />
        </>
      )}
    </InStory>
  );
}

export function CommandBlock(): ReactElement {
  return (
    <BlockCard title="Command bar" description="Open the palette, then type to filter or use the arrow keys.">
      <CommandButton />
    </BlockCard>
  );
}

const PEOPLE = [
  { id: "grace", name: "Grace Hopper" },
  { id: "alan", name: "Alan Turing" },
  { id: "ada", name: "Ada Lovelace" },
  { id: "linus", name: "Linus Torvalds" },
  { id: "margaret", name: "Margaret Hamilton" },
];
const nameOf = (id: string): string => PEOPLE.find((person) => person.id === id)?.name ?? id;

export function InviteBlock(): ReactElement {
  const [invited, setInvited] = useState(["grace"]);
  return (
    <BlockCard title="Invite to team" description="Search people and add as many as you like.">
      <Field>
        <FieldLabel htmlFor="invite-people">People</FieldLabel>
        <MultiSelect value={invited} onValueChange={setInvited} displayValue={nameOf}>
          <ComboboxInput id="invite-people" placeholder="Search people" />
          <ComboboxContent emptyText="No one found.">
            {PEOPLE.map((person) => (
              <ComboboxItem key={person.id} value={person.id} textValue={person.name}>
                {person.name}
              </ComboboxItem>
            ))}
          </ComboboxContent>
        </MultiSelect>
      </Field>
      <Button disabled={invited.length === 0}>Send {invited.length} invites</Button>
    </BlockCard>
  );
}

export function AssignBlock(): ReactElement {
  const [owner, setOwner] = useState("");
  return (
    <BlockCard title="Assign order" description="Pick the team member who owns order A-1024.">
      <Field>
        <FieldLabel htmlFor="assign-owner">Owner</FieldLabel>
        <Combobox value={owner} onValueChange={setOwner} displayValue={nameOf}>
          <ComboboxInput id="assign-owner" placeholder="Search team members" />
          <ComboboxContent emptyText="No one found.">
            {PEOPLE.map((person) => (
              <ComboboxItem key={person.id} value={person.id} textValue={person.name}>
                {person.name}
              </ComboboxItem>
            ))}
          </ComboboxContent>
        </Combobox>
      </Field>
      <Button disabled={owner === ""}>Assign</Button>
    </BlockCard>
  );
}
