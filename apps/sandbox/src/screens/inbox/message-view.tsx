import {
  Avatar,
  AvatarFallback,
  Button,
  Icon,
  Separator,
  Stack,
  toast,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { personById } from "../../data.ts";
import type { Message } from "../../data.ts";
import { ReplyDialog } from "./reply-dialog.tsx";

type Props = { readonly message: Message; readonly onBack: () => void };

export function MessageView({ message, onBack }: Props): ReactElement {
  const sender = personById(message.from);
  return (
    <article aria-labelledby={`subject-${message.id}`} className="grid gap-4">
      <Button variant="ghost" size="sm" className="justify-self-start expanded:hidden" onClick={onBack}>
        <Icon name="arrow-left" /> Inbox
      </Button>
      <header className="flex flex-wrap items-start gap-3">
        <Avatar className="size-10">
          <AvatarFallback>{sender?.initials}</AvatarFallback>
        </Avatar>
        <Stack gap="xs" className="min-w-0 flex-1">
          <h2 id={`subject-${message.id}`} className="text-xl">
            {message.subject}
          </h2>
          <p className="text-sm text-muted-foreground">
            {sender?.name}, {sender?.role} · {message.time}
          </p>
        </Stack>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              aria-label="Archive"
              onClick={() => {
                toast("Archived");
              }}
            >
              <Icon name="check" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Archive</TooltipContent>
        </Tooltip>
      </header>
      <Separator />
      <Stack gap="sm" className="max-w-[70ch]">
        {message.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Stack>
      <div>
        <ReplyDialog message={message} />
      </div>
    </article>
  );
}
