import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  PolymorphProvider,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@omega24/polymorph";
import { DragHandle } from "@omega24/polymorph/workspace";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactElement } from "react";

import { InStory } from "./in-story.tsx";

const ITEMS = Array.from({ length: 24 }, (_, i) => `Category ${i + 1}`);

function List({ count }: { count: number }): ReactElement {
  return (
    <ul className="grid gap-2 text-sm">
      {ITEMS.slice(0, count).map((name) => (
        <li key={name} className="rounded-md border px-3 py-2">
          {name}
        </li>
      ))}
    </ul>
  );
}

function Example({
  snapPoints,
  count = 3,
  inDialog = false,
}: {
  snapPoints?: readonly number[];
  count?: number;
  inDialog?: boolean;
}): ReactElement {
  const handle = (
    <DragHandle
      label="Resize sheet"
      snapLabel={(point) => `Sheet at ${point * 100}%`}
      {...(snapPoints ? { snapPoints } : {})}
    />
  );
  return (
    <InStory>
      {(container) =>
        inDialog ? (
          <Dialog defaultOpen>
            <DialogTrigger asChild>
              <Button variant="outline">Filters</Button>
            </DialogTrigger>
            <DialogContent presentation="sheet" container={container}>
              {handle}
              <DialogHeader>
                <DialogTitle>Filters</DialogTitle>
                <DialogDescription>Drag the handle to resize or close.</DialogDescription>
              </DialogHeader>
              <List count={count} />
            </DialogContent>
          </Dialog>
        ) : (
          <Sheet defaultOpen>
            <SheetTrigger asChild>
              <Button variant="outline">Filters</Button>
            </SheetTrigger>
            <SheetContent side="bottom" container={container}>
              {handle}
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Drag the handle to resize or close.</SheetDescription>
              </SheetHeader>
              <List count={count} />
            </SheetContent>
          </Sheet>
        )
      }
    </InStory>
  );
}

const meta = {
  title: "Overlays/DragHandle",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Opens half way; press or drag to reach full height, drag down to close. */
export const BottomSheet: Story = { args: { snapPoints: [0.5, 1], count: 24 } };
/** One point (the default): the handle only drags to close. */
export const DragToClose: Story = {};
/** The handle hides when the dialog takes the centred modal form. */
export const InDialog: Story = { args: { inDialog: true, snapPoints: [0.5, 1] } };

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example snapPoints={[0.5, 1]} />
      </div>
    </PolymorphProvider>
  ),
};
