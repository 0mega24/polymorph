import {
  Avatar,
  AvatarFallback,
  Badge,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { personById } from "../../data.ts";
import type { Message } from "../../data.ts";
import { MessageActions } from "./message-actions.tsx";

type Props = {
  readonly messages: readonly Message[];
  readonly selected: string | undefined;
  readonly onSelect: (id: string) => void;
};

export function MessageList({ messages, selected, onSelect }: Props): ReactElement {
  return (
    <ItemGroup aria-label="Messages" className="gap-1">
      {messages.map((message) => (
        <Item key={message.id} variant={message.id === selected ? "muted" : "default"} className="relative">
          <ItemMedia>
            <Avatar>
              <AvatarFallback>{personById(message.from)?.initials}</AvatarFallback>
            </Avatar>
          </ItemMedia>
          <ItemContent>
            <ItemTitle>
              {/* Stretched button: the whole row opens the message. */}
              <button
                type="button"
                className="text-start outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                aria-current={message.id === selected ? "true" : undefined}
                onClick={() => {
                  onSelect(message.id);
                }}
              >
                {message.unread ? <span className="sr-only">Unread: </span> : null}
                {message.subject}
              </button>
              {message.label === undefined ? null : <Badge variant="outline">{message.label}</Badge>}
            </ItemTitle>
            <ItemDescription className={message.unread ? "text-foreground" : undefined}>
              {personById(message.from)?.name} · {message.time} — {message.preview}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <MessageActions message={message} />
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}
