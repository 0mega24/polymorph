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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  PolymorphProvider,
} from "@omega24/polymorph";
import type { Backdrop, Presentation } from "@omega24/polymorph";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { InStory } from "./in-story.tsx";

const PARAGRAPHS = Array.from(
  { length: 12 },
  (_, i) =>
    `Section ${i + 1}. These terms describe how your workspace data is stored, who can see it, and how long it is kept after you leave. Scroll to read them all before accepting.`,
);

function Example({
  presentation = "auto",
  long = false,
  backdrop = "dim",
  locked = false,
  size = "md",
  fullScreen = false,
}: {
  presentation?: Presentation;
  long?: boolean;
  backdrop?: Backdrop;
  locked?: boolean;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
}) {
  return (
    <InStory>
      {(container) => (
        <Dialog defaultOpen>
          <DialogTrigger asChild>
            <Button variant="outline">Edit profile</Button>
          </DialogTrigger>
          <DialogContent
            presentation={presentation}
            container={container}
            backdrop={backdrop}
            closeOnOutsideClick={!locked}
            closeOnEscape={!locked}
            size={size}
            fullScreen={fullScreen}
          >
            <DialogHeader>
              <DialogTitle>{long ? "Terms of service" : "Edit profile"}</DialogTitle>
              <DialogDescription>
                {long ? "Please read the full terms." : "Changes to your profile are visible to your team."}
              </DialogDescription>
            </DialogHeader>
            {long ? (
              <div className="grid gap-3 text-sm">
                {PARAGRAPHS.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            ) : null}
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button>{long ? "Accept" : "Save changes"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </InStory>
  );
}

function DeleteConfirm({ container }: { container: HTMLElement }) {
  return (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete</Button>
      </AlertDialogTrigger>
      <AlertDialogContent presentation="modal" container={container}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep project</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

const meta = {
  title: "Overlays/Dialog",
  component: Example,
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Bottom sheet on phones and touch screens, centred modal on expanded screens with a mouse. */
export const Auto: Story = {};
export const Sheet: Story = { args: { presentation: "sheet" } };
export const Modal: Story = { args: { presentation: "modal" } };
export const LongContent: Story = { args: { long: true } };
export const BackdropBlur: Story = { args: { backdrop: "blur" } };
export const BackdropNone: Story = { args: { backdrop: "none" } };
export const SizeSmall: Story = { args: { presentation: "modal", size: "sm" } };
export const SizeLarge: Story = { args: { presentation: "modal", size: "lg" } };
export const FullScreen: Story = { args: { fullScreen: true, long: true } };
/** Outside click and Escape do not close it; the footer button does. */
export const NoOutsideClose: Story = { args: { locked: true } };

/** The inner AlertDialog adds no second dim layer. Escape closes only the inner one. */
export const Nested: Story = {
  render: () => (
    <InStory>
      {(container) => (
        <Dialog defaultOpen>
          <DialogContent presentation="modal" container={container}>
            <DialogHeader>
              <DialogTitle>Project settings</DialogTitle>
              <DialogDescription>Rename the project or delete it.</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DeleteConfirm container={container} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </InStory>
  ),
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
