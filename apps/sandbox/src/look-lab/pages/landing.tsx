import { Avatar, AvatarFallback, Card, CardContent, CardHeader, Heading, Progress, Stat } from "@omega24/polymorph";
import { Sparkline } from "@omega24/polymorph/charts";
import { Container, Eyebrow, Prose, PullQuote, Section, Sidenote } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { COL_5, COL_7, Cards, Foot, LEAD, LinkButton, Nav, Rail, SPLIT } from "../chrome.tsx";

function Glyph(): ReactElement {
  return <span className="block size-7.5 rounded-marker border-2 border-current" />;
}

function ShotRow({
  id,
  title,
  state,
  signal = false,
  muted = false,
}: {
  readonly id: string;
  readonly title: string;
  readonly state: string;
  readonly signal?: boolean;
  readonly muted?: boolean;
}): ReactElement {
  return (
    <div className="flex items-center gap-3 border-b px-4 py-2.5 last:border-b-0">
      <span className="w-14 flex-none font-mono text-xs text-muted-foreground">{id}</span>
      <span className="min-w-0 flex-1">{title}</span>
      <span
        className={`flex items-center gap-1.5 whitespace-nowrap ${signal ? "text-signal" : ""} ${muted ? "text-muted-foreground" : ""}`}
      >
        <span className="size-2 rounded-marker bg-current" />
        {state}
      </span>
    </div>
  );
}

function ReleaseShot(): ReactElement {
  return (
    <Card variant="shot">
      <div className="flex justify-between border-b px-4 py-3">
        <b>Release 2.4</b>
        <span className="text-muted-foreground">Nov 21</span>
      </div>
      <div className="grid grid-cols-3 border-b">
        <Stat value="68%" label="Complete" size="sm" className="px-4 py-3">
          <Progress value={68} aria-label="Complete" className="h-0.5" />
        </Stat>
        <Stat value="26/49" label="Points" size="sm" className="border-s px-4 py-3" />
        <Stat value={<span className="text-signal">1</span>} label="Blocked" size="sm" className="border-s px-4 py-3" />
      </div>
      <ShotRow id="T-137" title="Rate-limit the export API" state="Blocked" signal />
      <ShotRow id="T-142" title="Bottom sheet for filters" state="Active" />
      <ShotRow id="T-139" title="Billing page redesign" state="Review" muted />
    </Card>
  );
}

const PRINCIPLES = [
  ["One view of a release", "Tickets, deploys and decisions in one list, ordered by what blocks shipping."],
  ["Same release, any screen", "One-hand on a phone, dense on a laptop, a wall display at 4K. Designed for each."],
  ["Honest numbers", "Every figure links to the tickets behind it. No velocity theatre."],
] as const;

const NUMBERS = [
  ["5×", "more releases tracked than a year ago", [27, 25, 24, 21, 18, 15, 10, 7, 3]],
  ["11s", "median time to find a blocker", [4, 8, 7, 12, 14, 18, 22, 24, 26]],
  ["98%", "of teams still use Atlas after 90 days", [6, 5, 6, 4, 5, 4, 4, 3, 4]],
] as const;

export function Landing(): ReactElement {
  return (
    <main>
      <Nav
        brand="Atlas"
        links={["Product", "Customers", "Pricing", "Docs"]}
        current="Product"
        action={<LinkButton size="sm">Book a demo</LinkButton>}
      />
      <Section>
        <Container className={`${SPLIT} @expanded/section:items-end`}>
          <div className={`flex flex-col gap-5 ${COL_7}`}>
            <Eyebrow>Release management</Eyebrow>
            <Heading level={1} size="display">
              Ship on time, on every screen.
            </Heading>
            <Prose>
              <p className={LEAD}>
                Atlas tracks every release from first ticket to deploy and shows the one thing that is blocking it, on a
                phone between meetings or a 4K wall in the war room.
              </p>
              <Sidenote>Median time to find a blocker is 11 seconds, measured across 1,200 teams.</Sidenote>
            </Prose>
            <div className="flex flex-wrap items-center gap-3">
              <LinkButton size="lg">Book a demo</LinkButton>
              <LinkButton size="lg" variant="outline">
                See how it works
              </LinkButton>
            </div>
          </div>
          <div className={COL_5}>
            <ReleaseShot />
          </div>
        </Container>
      </Section>
      <Section className="py-6">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-muted-foreground">
          <Eyebrow>Trusted by 1,200 product teams</Eyebrow>
          {["Northwind", "Kestrel", "Orbital", "Lumen", "Halcyon", "Quarry"].map((name) => (
            <b key={name}>{name}</b>
          ))}
        </Container>
      </Section>
      <Section>
        <Rail label="01 · Principles">
          <div className="flex flex-col gap-8">
            <Heading>Quiet until it matters.</Heading>
            <Cards cols={3}>
              {PRINCIPLES.map(([title, text]) => (
                <Card key={title}>
                  <CardHeader>
                    <Glyph />
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2.5">
                    <Heading level={3} size="item">
                      {title}
                    </Heading>
                    <p className="text-muted-foreground">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </Cards>
          </div>
        </Rail>
      </Section>
      <Section tone="alt">
        <Rail label="02 · In numbers">
          <Cards cols={3}>
            {NUMBERS.map(([value, label, points]) => (
              <Stat key={value} value={value} label={label} size="lg">
                <Sparkline points={points} className="max-w-60" />
              </Stat>
            ))}
          </Cards>
        </Rail>
      </Section>
      <Section>
        <Rail label="03 · Voices">
          <figure className="flex flex-col gap-5">
            <PullQuote
              cite={
                <span className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-brand" />
                  </Avatar>
                  Tom Ostrander · Director of Product, Orbital
                </span>
              }
            >
              “We put the board on a 4K screen in the office and stopped holding status meetings.”
            </PullQuote>
          </figure>
        </Rail>
      </Section>
      <Section tone="alt">
        <Rail label="04 · Start">
          <div className="flex flex-col gap-5">
            <Heading>Run your next release in Atlas.</Heading>
            <p className={LEAD}>Free for teams up to ten. Import from your tracker in about two minutes.</p>
            <div className="flex flex-wrap items-center gap-3">
              <LinkButton size="lg">Start free</LinkButton>
              <LinkButton size="lg" variant="outline">
                Talk to us
              </LinkButton>
            </div>
          </div>
        </Rail>
      </Section>
      <Foot links={["Status", "Security", "Changelog"]}>© 2026 Atlas Labs (fictional)</Foot>
    </main>
  );
}
