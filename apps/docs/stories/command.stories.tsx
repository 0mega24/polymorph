import { Button, PolymorphProvider } from "@omega24/polymorph";
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "./in-story.tsx";

type ExampleProps = { labels?: string[] };

const DESTINATIONS = ["Orders", "Customers", "Invoices"];

type PaletteProps = { open: boolean; onOpenChange: (open: boolean) => void; labels: string[]; container: HTMLElement };

function Palette({ open, onOpenChange, labels, container }: PaletteProps): ReactElement {
  const close = (): void => {
    onOpenChange(false);
  };
  return (
    <Command open={open} onOpenChange={onOpenChange} label="Command palette" shortcut="mod+k" container={container}>
      <CommandInput placeholder="Search commands" aria-label="Search commands" />
      <CommandList emptyText="No command matches.">
        <CommandGroup label="Go to">
          {labels.map((label) => (
            <CommandItem key={label} asChild textValue={label}>
              <a href={`#${label}`} onClick={close}>
                {label}
              </a>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup label="Actions">
          <CommandItem onSelect={close} keys={["Ctrl", "N"]}>
            New order
          </CommandItem>
          <CommandItem onSelect={close} keys={["Ctrl", "I"]}>
            Invite a teammate
          </CommandItem>
          <CommandItem onSelect={close} disabled>
            Archive all
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function LauncherExample(): ReactElement {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const close = (): void => {
    setOpen(false);
  };
  return (
    <InStory>
      {(container) => (
        <>
          <p>Type anywhere to open the launcher. {copied === "" ? "" : `Copied ${copied}.`}</p>
          <Command open={open} onOpenChange={setOpen} label="Launcher" typeToOpen container={container}>
            <CommandInput placeholder="Search, or type > for actions" aria-label="Search" />
            <CommandList emptyText="No command matches.">
              {["Orders", "Customers"].map((name) => (
                <CommandItem
                  key={name}
                  onSelect={close}
                  onSecondarySelect={() => {
                    setCopied(name);
                  }}
                  secondaryLabel="Copy URL"
                >
                  {name}
                </CommandItem>
              ))}
              <CommandGroup label="Actions">
                <CommandItem action onSelect={close}>
                  Restart webdb
                </CommandItem>
                <CommandItem action onSelect={close}>
                  Wake nas
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </>
      )}
    </InStory>
  );
}

function Example({ labels = DESTINATIONS }: ExampleProps): ReactElement {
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
          </Button>
          <Palette open={open} onOpenChange={setOpen} labels={labels} container={container} />
        </>
      )}
    </InStory>
  );
}

const meta = {
  title: "Overlays/Command",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Launcher: Story = { render: () => <LauncherExample /> };

export const LongContent: Story = {
  args: {
    labels: [
      "A destination with a very long name that does not fit the width of the palette at all",
      "Another extremely long destination that must wrap or truncate without breaking the layout",
    ],
  },
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example />
      </div>
    </PolymorphProvider>
  ),
};
