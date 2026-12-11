import { Button, PolymorphProvider, Popover, PopoverContent, PopoverTrigger } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { InStory } from "./in-story.tsx";

function Example({ side = "bottom" }: { side?: "top" | "right" | "bottom" | "left" }) {
  return (
    <InStory>
      {(container) => (
        <Popover defaultOpen>
          <PopoverTrigger asChild>
            <Button variant="outline">Share</Button>
          </PopoverTrigger>
          <PopoverContent side={side} align="start" container={container} aria-label="Share">
            <div className="grid gap-3">
              <h2 className="text-base leading-tight">Share this document</h2>
              <p className="text-sm">Anyone in your workspace with the link can view it.</p>
              <Button size="sm">Copy link</Button>
            </div>
          </PopoverContent>
        </Popover>
      )}
    </InStory>
  );
}

const meta = {
  title: "Overlays/Popover",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Right: Story = { args: { side: "right" } };

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example />
      </div>
    </PolymorphProvider>
  ),
};
