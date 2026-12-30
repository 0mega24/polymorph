import { Badge, Heading, Input } from "@omega24/polymorph";
import { Container, Eyebrow, Section } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { Foot, LEAD, Nav, SIDE_LINK, SMALL } from "../chrome.tsx";

const GUIDE: readonly (readonly [string, readonly string[]])[] = [
  ["Start", ["Introduction", "Import a project", "Invite your team"]],
  ["Guides", ["Releases", "Blockers", "Wall displays", "Automations"]],
  ["Reference", ["REST API", "Webhooks", "Changelog"]],
];

type Kind = "New" | "Fixed" | "Improved";
const BADGE = { New: "brand", Fixed: "signal", Improved: "muted" } as const satisfies Record<Kind, string>;

const ENTRIES: readonly { version: string; date: string; items: readonly (readonly [Kind, string])[] }[] = [
  {
    version: "v2.4.0",
    date: "Nov 14, 2026",
    items: [
      [
        "New",
        "Wall display mode: a read-only board that scales from 1080p to 4K and hides everything except blockers.",
      ],
      ["New", "Bottom-sheet filters on phones, reachable with one thumb."],
      ["Fixed", "Export API no longer times out on releases with more than 2,000 tickets."],
    ],
  },
  {
    version: "v2.3.2",
    date: "Oct 30, 2026",
    items: [
      ["Improved", "Board loads 40% faster on slow connections."],
      ["Fixed", "Blocked tickets kept their highlight after being unblocked."],
    ],
  },
  {
    version: "v2.3.0",
    date: "Oct 09, 2026",
    items: [
      ["New", "Command bar (⌘K) with search across tickets, deploys and decisions."],
      ["Improved", "Tabular figures in every table so numbers do not jump."],
    ],
  },
  { version: "v2.2.0", date: "Sep 18, 2026", items: [["New", "Webhooks for release state changes."]] },
];

export function Docs(): ReactElement {
  return (
    <main>
      <Nav
        brand="Atlas Docs"
        links={["Guides", "API", "Changelog", "Status"]}
        current="Changelog"
        action={<Input placeholder="Search  ⌘K" aria-label="Search" className="h-9 w-44" />}
      />
      <Section className="pt-10">
        <Container className="grid gap-10 @expanded/section:grid-cols-12 @expanded/section:gap-x-12">
          <aside className="hidden flex-col text-sm @expanded/section:col-span-2 @expanded/section:flex">
            {GUIDE.map(([group, links]) => (
              <div key={group} className="mt-4 flex flex-col first:mt-0">
                <Eyebrow className="mb-1.5">{group}</Eyebrow>
                {links.map((link) => (
                  <a key={link} href="#" aria-current={link === "Changelog" ? "page" : undefined} className={SIDE_LINK}>
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </aside>
          <div className="flex flex-col gap-5 @expanded/section:col-span-8">
            <Eyebrow>Docs / Changelog</Eyebrow>
            <Heading level={1} size="title">
              Changelog
            </Heading>
            <p className={LEAD}>New features, fixes and improvements, newest first. Subscribe by RSS or in the app.</p>
            <div>
              {ENTRIES.map((entry) => (
                <article
                  key={entry.version}
                  className="grid gap-x-8 gap-y-3 border-t py-7 @expanded/section:grid-cols-4"
                >
                  <div className="flex flex-col gap-2 @expanded/section:col-span-1">
                    <b className="font-numeral">{entry.version}</b>
                    <span className={`font-numeral ${SMALL}`}>{entry.date}</span>
                  </div>
                  <ul className="flex list-none flex-col gap-2.5 @expanded/section:col-span-3">
                    {entry.items.map(([kind, text]) => (
                      <li key={text} className="flex items-baseline gap-3">
                        <Badge variant={BADGE[kind]} className="min-w-19">
                          {kind}
                        </Badge>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
          <aside className="hidden flex-col text-sm @expanded/section:col-span-2 @expanded/section:flex">
            <Eyebrow className="mb-1.5">On this page</Eyebrow>
            {ENTRIES.map((entry, index) => (
              <a key={entry.version} href="#" aria-current={index === 0 ? "true" : undefined} className={SIDE_LINK}>
                {entry.version}
              </a>
            ))}
          </aside>
        </Container>
      </Section>
      <Foot links={["Edit this page", "RSS"]}>Atlas Docs (fictional)</Foot>
    </main>
  );
}
