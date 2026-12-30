import {
  Avatar,
  AvatarFallback,
  Card,
  CardContent,
  Heading,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omega24/polymorph";
import { CodeBlock, Container, Eyebrow, Prose, PullQuote, Section, Sidenote } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { Art } from "../art.tsx";
import { Foot, LEAD, LinkButton, Nav, SIDE_LINK, SMALL } from "../chrome.tsx";

export function Article(): ReactElement {
  return (
    <main>
      <Nav
        brand="Margins"
        links={["Essays", "Notes", "Archive", "About"]}
        current="Essays"
        action={<LinkButton size="sm">Subscribe</LinkButton>}
      />
      <Section>
        <Container className="flex flex-col gap-5">
          <Eyebrow>Essay · Nov 12, 2026 · 14 min</Eyebrow>
          <Heading level={1} size="title">
            The case for boring interfaces.
          </Heading>
          <p className={LEAD}>
            Interfaces that never surprise you are hard to make and easy to dismiss. Notes from three years of removing
            features from a release tool.
          </p>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-brand" />
            </Avatar>
            <span>
              <b>Ines Varga</b>
              <br />
              <span className={SMALL}>Design lead, Atlas</span>
            </span>
          </div>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container className="grid gap-10 @expanded/section:grid-cols-12 @expanded/section:gap-x-12">
          <aside className="hidden flex-col text-sm @expanded/section:col-span-2 @expanded/section:flex">
            <Eyebrow className="mb-1.5">Contents</Eyebrow>
            {["The problem", "What we removed", "Measuring calm", "What stayed"].map((name, index) => (
              <a key={name} href="#" aria-current={index === 0 ? "true" : undefined} className={SIDE_LINK}>
                {name}
              </a>
            ))}
          </aside>
          <Prose className="max-w-none @expanded/section:col-span-10">
            <p>
              The release board had twenty-three filters. We knew because we counted them during an incident, when
              nobody could find the one ticket that was blocking the deploy. It was there, under a saved view that only
              one person used.
            </p>
            <Sidenote>The incident review is public. It took us 41 minutes to find a one-line config change.</Sidenote>
            <p>
              Nobody had asked for twenty-three filters. Each was a reasonable answer to one person&apos;s reasonable
              request, and together they made the board unreadable at the moment it mattered most.
            </p>
            <h2>What we removed</h2>
            <p>
              Over three years we removed fourteen features. We kept a log: what it did, who used it, and what they used
              instead. Most people used nothing instead. They had stopped using the feature long before we removed it.
            </p>
            <Sidenote>Usage below 2% of weekly active users for six months was our cut-off.</Sidenote>
            <figure>
              <Art v="v3" shape="wide" />
              <figcaption className={`mt-2 ${SMALL}`}>
                Fig. 1 — Filters per board, 2023 to 2026. Each dot is one team.
              </figcaption>
            </figure>
            <PullQuote>A boring interface is one where the surprise is always the data, never the software.</PullQuote>
            <h2>Measuring calm</h2>
            <p>
              We measured the time from opening the board to clicking the blocking ticket. Lower was better, and every
              removal moved it down.
            </p>
            <Table scrollLabel="Filters by year">
              <TableHeader>
                <TableRow>
                  <TableHead className="eyebrow">Year</TableHead>
                  <TableHead className="eyebrow">Filters</TableHead>
                  <TableHead className="eyebrow">Time to blocker</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  ["2023", "23", "94 s"],
                  ["2024", "12", "38 s"],
                  ["2026", "4", "11 s"],
                ].map(([year, filters, time]) => (
                  <TableRow key={year}>
                    <TableCell className="font-numeral">{year}</TableCell>
                    <TableCell className="font-numeral">{filters}</TableCell>
                    <TableCell className={`font-numeral ${year === "2026" ? "text-signal" : ""}`}>{time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p>The check that keeps us honest is a small test in CI:</p>
            <CodeBlock aria-label="CI test">
              <span className="text-signal">expect</span>
              {"(board.filters).toHaveLength(4);\n"}
              <span className="text-signal">expect</span>
              (timeToBlocker(fixture)).toBeLessThan(15_000);
            </CodeBlock>
            <h2>What stayed</h2>
            <p>
              Search, one sort and a single highlight colour for anything that blocks a release. Everything else on the
              board is the same grey, and that is the point.
            </p>
            <Card className="mt-8">
              <CardContent className="flex flex-col gap-2.5">
                <Eyebrow>Next essay</Eyebrow>
                <Heading level={3} size="item">
                  <a href="#">Designing for the second screen in the room</a>
                </Heading>
                <p className="text-muted-foreground">The wall display is a different reader. Write for it.</p>
              </CardContent>
            </Card>
          </Prose>
        </Container>
      </Section>
      <Foot links={["RSS", "Colophon"]}>Margins (fictional)</Foot>
    </main>
  );
}
