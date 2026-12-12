import {
  Button,
  PolymorphProvider,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@omega24/polymorph";
import type { Backdrop } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { InStory } from "./in-story.tsx";

const FILTERS = Array.from({ length: 24 }, (_, i) => `Category ${i + 1}`);

function Example({
  side = "end",
  long = false,
  backdrop = "dim",
  size = "md",
  fullScreen = false,
}: {
  side?: "top" | "bottom" | "start" | "end";
  long?: boolean;
  backdrop?: Backdrop;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
}) {
  return (
    <InStory>
      {(container) => (
        <Sheet defaultOpen>
          <SheetTrigger asChild>
            <Button variant="outline">Filters</Button>
          </SheetTrigger>
          <SheetContent side={side} container={container} backdrop={backdrop} size={size} fullScreen={fullScreen}>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>Narrow the results by category and date.</SheetDescription>
            </SheetHeader>
            <ul className="grid gap-2 text-sm">
              {(long ? FILTERS : FILTERS.slice(0, 3)).map((name) => (
                <li key={name} className="rounded-md border px-3 py-2">
                  {name}
                </li>
              ))}
            </ul>
            <SheetFooter>
              <Button>Show results</Button>
              <SheetClose asChild>
                <Button variant="outline">Cancel</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )}
    </InStory>
  );
}

const meta = {
  title: "Overlays/Sheet",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const End: Story = {};
export const Start: Story = { args: { side: "start" } };
export const Top: Story = { args: { side: "top" } };
export const Bottom: Story = { args: { side: "bottom" } };
export const BackdropBlur: Story = { args: { backdrop: "blur" } };
export const SizeSmall: Story = { args: { size: "sm" } };
export const SizeLarge: Story = { args: { size: "lg" } };
export const FullScreen: Story = { args: { fullScreen: true, long: true } };
export const BottomLarge: Story = { args: { side: "bottom", size: "lg", long: true } };
export const LongContent: Story = { args: { long: true } };
export const LongContentBottom: Story = { args: { side: "bottom", long: true } };

/** `start` is the right-hand edge in right-to-left layouts. */
export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example side="start" />
      </div>
    </PolymorphProvider>
  ),
};
