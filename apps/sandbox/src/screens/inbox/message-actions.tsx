import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  Icon,
  toast,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import type { Message } from "../../data.ts";

/** Per-message menu: an action sheet-sized list on touch, a dense menu with shortcuts on desktop. */
export function MessageActions({ message }: { message: Message }): ReactElement {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" aria-label={`Actions for “${message.subject}”`} className="relative z-10">
          <Icon name="more-horizontal" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onSelect={() => {
            toast(`Marked “${message.subject}” as unread`);
          }}
        >
          Mark as unread
          <DropdownMenuShortcut>U</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => {
            toast(`Archived “${message.subject}”`);
          }}
        >
          Archive
          <DropdownMenuShortcut>E</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={() => {
            toast.error(`Deleted “${message.subject}”`);
          }}
        >
          Delete
          <DropdownMenuShortcut>#</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
