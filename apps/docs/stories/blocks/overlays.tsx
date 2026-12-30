import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@omega24/polymorph";
import { DragHandle } from "@omega24/polymorph/workspace";
import { useState } from "react";
import type { ComponentProps, ReactElement } from "react";

import { InStory } from "../in-story.tsx";
import { BlockCard } from "./shared.tsx";

type DialogContentOptions = Omit<ComponentProps<typeof DialogContent>, "container" | "children">;
type SheetContentOptions = Omit<ComponentProps<typeof SheetContent>, "container" | "children">;

const DIALOGS = [
  { label: "Dialog small", content: { size: "sm" } },
  { label: "Dialog medium", content: { size: "md" } },
  { label: "Dialog large", content: { size: "lg" } },
  { label: "Dialog full screen", content: { fullScreen: true } },
  { label: "Backdrop blur", content: { backdrop: "blur" } },
  { label: "Backdrop none", content: { backdrop: "none" } },
] satisfies { label: string; content: DialogContentOptions }[];

const SIDES = ["top", "bottom", "start", "end"] as const;

function EditProject(): ReactElement {
  return (
    <>
      <DialogHeader>
        <DialogTitle>Edit project</DialogTitle>
        <DialogDescription>Rename the project. Members see the new name at once.</DialogDescription>
      </DialogHeader>
      <Input aria-label="Project name" defaultValue="Northwind" />
    </>
  );
}

function DialogCase({
  label,
  content,
  container,
}: {
  label: string;
  content: DialogContentOptions;
  container: HTMLElement;
}): ReactElement {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">{label}</Button>
      </DialogTrigger>
      <DialogContent container={container} {...content}>
        <EditProject />
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

type SheetCaseProps = {
  label: string;
  content: SheetContentOptions;
  container: HTMLElement;
  modal?: boolean;
  snapPoints?: readonly number[];
};

function SheetCase({ label, content, container, modal = true, snapPoints }: SheetCaseProps): ReactElement {
  return (
    <Sheet modal={modal}>
      <SheetTrigger asChild>
        <Button variant="outline">{label}</Button>
      </SheetTrigger>
      <SheetContent container={container} {...content}>
        {snapPoints ? <DragHandle label="Resize sheet" snapPoints={snapPoints} /> : null}
        <SheetHeader>
          <SheetTitle>{label}</SheetTitle>
          <SheetDescription>Project details stay in view while you work.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

function NestedConfirm({ container }: { container: HTMLElement }): ReactElement {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Nested confirm</Button>
      </DialogTrigger>
      <DialogContent container={container}>
        <EditProject />
        <DialogFooter>
          <Button
            variant="destructive"
            onClick={() => {
              setConfirmOpen(true);
            }}
          >
            Delete
          </Button>
        </DialogFooter>
        <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
          <AlertDialogContent container={container}>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this project?</AlertDialogTitle>
              <AlertDialogDescription>This removes Northwind and its files for good.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  setOpen(false);
                }}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DialogContent>
    </Dialog>
  );
}

export function OverlaysBlock(): ReactElement {
  return (
    <BlockCard title="Overlays" description="Dialog, sheet and backdrop options, each opened by its button.">
      <InStory>
        {(container) => (
          <div className="flex flex-wrap gap-2">
            {DIALOGS.map((item) => (
              <DialogCase key={item.label} {...item} container={container} />
            ))}
            {SIDES.map((side) => (
              <SheetCase key={side} label={`Sheet ${side}`} content={{ side }} container={container} />
            ))}
            <SheetCase label="Bottom sheet" content={{ side: "bottom" }} container={container} snapPoints={[0.5, 1]} />
            <SheetCase
              label="Inspector"
              content={{ side: "end", closeOnOutsideClick: false }}
              container={container}
              modal={false}
            />
            <NestedConfirm container={container} />
          </div>
        )}
      </InStory>
    </BlockCard>
  );
}
