import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  CardContent,
  Heading,
  Input,
  ToggleGroup,
  ToggleGroupItem,
} from "@omega24/polymorph";
import { DatedList, DatedRow } from "@omega24/polymorph/dates";
import { Container, Eyebrow, Prose, Section, Sidenote } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { Art } from "../art.tsx";
import type { ArtVariant } from "../art.tsx";
import { COL_5, COL_7, Cards, Foot, LEAD, LinkButton, Nav, Rail, SMALL, SPLIT } from "../chrome.tsx";

const POSTS: readonly { v: ArtVariant; kind: string; title: string; text: string; meta: string }[] = [
  {
    v: "v1",
    kind: "Essay",
    title: "Designing for the second screen in the room",
    text: "The wall display is a different reader. Write for it.",
    meta: "Oct 03 · 9 min",
  },
  {
    v: "v2",
    kind: "Note",
    title: "Grids are a promise, not a cage",
    text: "Why we break the grid once per page and never twice.",
    meta: "Sep 21 · 4 min",
  },
  {
    v: "v3",
    kind: "Tools",
    title: "A tiny CLI for checking contrast in CI",
    text: "Forty lines that caught eleven regressions.",
    meta: "Sep 02 · 6 min",
  },
  {
    v: "v5",
    kind: "Process",
    title: "Show the blocker, hide the rest",
    text: "On calm technology and status pages.",
    meta: "Aug 19 · 7 min",
  },
  {
    v: "v6",
    kind: "Essay",
    title: "What a nurse's pocket taught me about menus",
    text: "Three items, in order of panic.",
    meta: "Aug 02 · 6 min",
  },
  {
    v: "v1",
    kind: "Note",
    title: "Tabular figures everywhere",
    text: "Numbers that do not jump when they change.",
    meta: "Jul 14 · 3 min",
  },
];

export function Blog(): ReactElement {
  return (
    <main>
      <Nav
        brand="Margins"
        links={["Essays", "Notes", "Archive", "About"]}
        current="Essays"
        action={<LinkButton size="sm">Subscribe</LinkButton>}
      />
      <Section>
        <Container className={`${SPLIT} @expanded/section:items-end`}>
          <div className={`flex flex-col gap-5 ${COL_7}`}>
            <Eyebrow>Featured essay · 14 min</Eyebrow>
            <Heading level={1} size="display">
              The case for boring interfaces.
            </Heading>
            <Prose>
              <p className={LEAD}>
                Interfaces that never surprise you are hard to make and easy to dismiss. Notes from three years of
                removing features.
              </p>
              <Sidenote>First published in the autumn print issue.</Sidenote>
            </Prose>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback className="bg-brand" />
              </Avatar>
              <span>
                <b>Ines Varga</b>
                <br />
                <span className={SMALL}>Nov 12, 2026</span>
              </span>
            </div>
          </div>
          <a href="#" aria-label="Read the essay" className={COL_5}>
            <Art v="v4" />
          </a>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container className="flex flex-col gap-8">
          <ToggleGroup type="single" variant="chip" defaultValue="all" aria-label="Filter posts">
            {["All", "Essays", "Notes", "Tools", "Process"].map((name) => (
              <ToggleGroupItem key={name} value={name.toLowerCase()}>
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Cards cols={3}>
            {POSTS.map((post) => (
              <Card key={post.title}>
                <CardContent className="flex flex-col gap-2.5">
                  <Art v={post.v} />
                  <Eyebrow>{post.kind}</Eyebrow>
                  <Heading level={3} size="item">
                    <a href="#">{post.title}</a>
                  </Heading>
                  <p className="text-muted-foreground">{post.text}</p>
                  <span className={`font-numeral ${SMALL}`}>{post.meta}</span>
                </CardContent>
              </Card>
            ))}
          </Cards>
        </Container>
      </Section>
      <Section>
        <Rail label="Archive">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <Heading level={3} size="item">
                2026
              </Heading>
              <DatedList>
                <DatedRow href="#" date="Jun 30" title="Small multiples for release health" meta="Essay" />
                <DatedRow href="#" date="May 11" title="Notes on a 4K status wall" meta="Note" />
                <DatedRow href="#" date="Mar 02" title="Undo is a feature, not a bug fix" meta="Essay" />
              </DatedList>
            </div>
            <div className="flex flex-col gap-3">
              <Heading level={3} size="item">
                2025
              </Heading>
              <DatedList>
                <DatedRow href="#" date="Dec 08" title="The year in removed features" meta="Essay" />
                <DatedRow href="#" date="Oct 17" title="Phone-first is not phone-only" meta="Note" />
              </DatedList>
            </div>
          </div>
        </Rail>
      </Section>
      <Section tone="alt">
        <Rail label="Newsletter">
          <div className="flex flex-col gap-5">
            <Heading>One letter a month. No tracking pixels.</Heading>
            <form
              className="flex flex-wrap gap-2"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <Input type="email" placeholder="you@example.com" aria-label="Email" className="h-11 min-w-44 flex-1" />
              <Button type="submit" size="lg">
                Subscribe
              </Button>
            </form>
            <p className={SMALL}>4,100 readers. Unsubscribe with one click.</p>
          </div>
        </Rail>
      </Section>
      <Foot links={["RSS", "Colophon"]}>Margins (fictional) · essays on tools and craft</Foot>
    </main>
  );
}
