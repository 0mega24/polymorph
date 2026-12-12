import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Backdrop, Presentation } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { InStory } from "./in-story.tsx";

function Example({ presentation = "auto", backdrop = "dim" }: { presentation?: Presentation; backdrop?: Backdrop }) {
  return (
    <InStory>
      {(container) => (
        <AlertDialog defaultOpen>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Delete project</Button>
          </AlertDialogTrigger>
          <AlertDialogContent presentation={presentation} container={container} backdrop={backdrop}>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this project?</AlertDialogTitle>
              <AlertDialogDescription>
                The project, its files and its history are removed for everyone. This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep project</AlertDialogCancel>
              <AlertDialogAction>Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </InStory>
  );
}

const meta = {
  title: "Overlays/Alert Dialog",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Bottom sheet on phones and touch screens, centred modal on expanded screens with a mouse. */
export const Auto: Story = {};
export const Sheet: Story = { args: { presentation: "sheet" } };
export const Modal: Story = { args: { presentation: "modal" } };
export const BackdropBlur: Story = { args: { backdrop: "blur" } };

export const RightToLeft: Story = {
  render: () => (
    <PolymorphProvider dir="rtl">
      <div dir="rtl">
        <Example />
      </div>
    </PolymorphProvider>
  ),
};
