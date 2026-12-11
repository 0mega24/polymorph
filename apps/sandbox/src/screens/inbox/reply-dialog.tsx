import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  FieldDescription,
  FieldLabel,
  Kbd,
  Textarea,
  toast,
} from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import type { Message } from "../../data.ts";

/** A bottom sheet on phones, a centred dialog with a mouse on a large screen: same component, `presentation="auto"`. */
export function ReplyDialog({ message }: { message: Message }): ReactElement {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const send = (): void => {
    setOpen(false);
    setText("");
    toast.success(`Reply sent to “${message.subject}”`);
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          Reply <Kbd>R</Kbd>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reply</DialogTitle>
          <DialogDescription>Re: {message.subject}</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="reply-text">Message</FieldLabel>
          <Textarea
            id="reply-text"
            value={text}
            onChange={(event) => {
              setText(event.target.value);
            }}
            rows={5}
          />
          <FieldDescription>Your reply goes to everyone on the thread.</FieldDescription>
        </Field>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={send} disabled={text.trim() === ""}>
            Send
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
