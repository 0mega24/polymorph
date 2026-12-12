import {
  Button,
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement } from "react";

import { InStory } from "./in-story.tsx";

function MoreMenu({ container }: { container: HTMLElement }): ReactElement {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">More</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" container={container}>
        <DropdownMenuItem>Open</DropdownMenuItem>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>
          Copy link
          <DropdownMenuShortcut>⌘L</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function FileMenu({
  name,
  labels,
  container,
}: {
  name: string;
  labels: boolean;
  container: HTMLElement;
}): ReactElement {
  return (
    <ContextMenu modal={false}>
      <ContextMenuTrigger className="flex min-h-24 min-w-0 flex-1 items-center justify-center rounded-md border border-dashed p-4 text-sm">
        <span className="truncate">{name} (right-click or long-press here)</span>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56" container={container}>
        {labels ? <ContextMenuLabel>File</ContextMenuLabel> : null}
        <ContextMenuGroup>
          <ContextMenuItem>Open</ContextMenuItem>
          <ContextMenuItem>Rename</ContextMenuItem>
          <ContextMenuItem>
            Copy link
            <ContextMenuShortcut>⌘L</ContextMenuShortcut>
          </ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        {labels ? <ContextMenuLabel>Danger zone</ContextMenuLabel> : null}
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

// A context menu is hidden, so each story also shows the visible alternative that holds the same actions.
function Layout({ name = "Quarterly report.pdf", labels = false }: { name?: string; labels?: boolean }): ReactElement {
  return (
    <InStory>
      {(container) => (
        <div className="flex items-center gap-3">
          <FileMenu name={name} labels={labels} container={container} />
          <MoreMenu container={container} />
        </div>
      )}
    </InStory>
  );
}

const meta = {
  title: "Overlays/Context Menu",
  component: Layout,
} satisfies Meta<typeof Layout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Closed here (e2e cannot right-click); the "More" button is the visible way to the same actions. */
export const Default: Story = {};

export const WithLabels: Story = { args: { labels: true } };

export const LongContent: Story = {
  args: {
    name: "Quarterly report with a very long file name that must truncate instead of pushing the button away.pdf",
  },
};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Layout />
      </div>
    </PolymorphProvider>
  ),
};
