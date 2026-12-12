"use client";
// Floor tabs: the ARIA tabs pattern with roving tabindex and arrow keys. No library.
import { useId, useState } from "react";
import type { KeyboardEvent, ReactElement } from "react";

const TABS = ["Account", "Password", "Billing"] as const;

export function FloorTabs(): ReactElement {
  const id = useId();
  const [active, setActive] = useState(0);
  function move(event: KeyboardEvent<HTMLElement>): void {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (step === undefined) {
      return;
    }
    const next = (active + step + TABS.length) % TABS.length;
    setActive(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  }
  return (
    <div className="pf-tabs">
      <div role="tablist" aria-label="Settings">
        {TABS.map((label, index) => (
          <button
            key={label}
            id={`${id}-t${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-p`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => {
              setActive(index);
            }}
            onKeyDown={move}
          >
            {label}
          </button>
        ))}
      </div>
      <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${active}`}>
        {TABS[active]} panel
      </div>
    </div>
  );
}
