import { Button, Icon, PolymorphProvider, Tooltip, TooltipContent, TooltipTrigger } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { InStory } from "./in-story.tsx";

/** Hover or keyboard focus shows it with a mouse; on touch screens a tap on the trigger toggles it. */
function Example({ side = "top" }: { side?: "top" | "right" | "bottom" | "left" }) {
  return (
    <InStory>
      {(container) => (
        <div className="flex min-h-40 items-center justify-center">
          <Tooltip defaultOpen>
            <TooltipTrigger asChild>
              <Button variant="outline" aria-label="Sync status">
                <Icon name="info" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side} container={container}>
              Last synced 2 minutes ago
            </TooltipContent>
          </Tooltip>
        </div>
      )}
    </InStory>
  );
}

const meta = {
  title: "Overlays/Tooltip",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Bottom: Story = { args: { side: "bottom" } };

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example side="left" />
      </div>
    </PolymorphProvider>
  ),
};
