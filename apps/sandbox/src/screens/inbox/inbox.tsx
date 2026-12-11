import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

import { MESSAGES } from "../../data.ts";
import { MessageList } from "./message-list.tsx";
import { MessageView } from "./message-view.tsx";

/**
 * List and reading pane side by side from the `expanded` size class up; on phones the list and the message
 * are separate views. Pure CSS: both panes render, classes decide which shows where.
 */
export function Inbox(): ReactElement {
  const [selectedId, setSelectedId] = useState<string>();
  const selected = MESSAGES.find((message) => message.id === selectedId);
  return (
    <div className="grid gap-6 expanded:grid-cols-[minmax(18rem,26rem)_minmax(0,1fr)] wide:grid-cols-[32rem_minmax(0,1fr)]">
      <section aria-label="Message list" className={selected ? "hidden expanded:block" : undefined}>
        <MessageList messages={MESSAGES} selected={selectedId} onSelect={setSelectedId} />
      </section>
      <section aria-label="Reading pane" className={selected ? undefined : "hidden expanded:block"}>
        {selected ? (
          <MessageView
            message={selected}
            onBack={() => {
              setSelectedId(undefined);
            }}
          />
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Pick a message</EmptyTitle>
              <EmptyDescription>Messages open here. On a phone they open full screen.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </div>
  );
}
