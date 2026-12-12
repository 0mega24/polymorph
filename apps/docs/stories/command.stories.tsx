import {
  Button,
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { ReactElement } from "react";

import { InStory } from "./in-story.tsx";

type ExampleProps = { labels?: string[] };

function Example({ labels = ["Orders", "Customers", "Invoices"] }: ExampleProps): ReactElement {
  const [open, setOpen] = useState(false);
  const close = (): void => {
    setOpen(false);
  };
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
          <Command open={open} onOpenChange={setOpen} label="Command palette" shortcut="mod+k" container={container}>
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
