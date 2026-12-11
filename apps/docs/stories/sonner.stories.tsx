import { Button, PolymorphProvider, Toaster, toast } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect } from "react";

function show() {
  // A fixed id keeps Strict Mode's double effect from stacking two copies.
  toast("Event created", {
    id: "story-toast",
    description: "Sunday, December 3 at 9:00 AM",
    duration: Number.POSITIVE_INFINITY,
    action: {
      label: "Undo",
      onClick: () => {
        toast.dismiss("story-toast");
      },
    },
  });
}

/** Bottom-centre on compact screens, bottom-end on expanded ones; clear of the home indicator. */
function Example() {
  useEffect(show, []);
  return (
    <>
      <Button variant="outline" onClick={show}>
        Show toast
      </Button>
      <Toaster />
    </>
  );
}

const meta = {
  title: "Overlays/Sonner",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example />
      </div>
    </PolymorphProvider>
  ),
};
