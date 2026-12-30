import { Card, CardContent, Heading } from "@omega24/polymorph";
import { DatedList, DatedRow } from "@omega24/polymorph/dates";
import { Container, Eyebrow, Prose, Section, Sidenote } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { COL_6, Cards, Foot, LEAD, LinkButton, Nav, Rail, SPLIT } from "../chrome.tsx";

const NOW = [
  ["Building", "A rota planner for night-shift nurses", "Phone first, works offline, prints on one A4 page."],
  ["Reading", "The Shape of Design", "Frank Chimero. Third time through, still underlining."],
  ["Learning", "Bookbinding", "Two coptic-stitch notebooks so far. One is usable."],
] as const;

export function Personal(): ReactElement {
  return (
    <main>
      <Nav
        brand="Noor Haddad"
        links={["Home", "Work", "Writing", "Now"]}
        current="Home"
        action={
          <LinkButton size="sm" variant="outline">
            Email
          </LinkButton>
        }
      />
      <Section>
        <Container className={`${SPLIT} @expanded/section:items-start`}>
          <div className={`flex flex-col gap-5 ${COL_6}`}>
            <Eyebrow>Designer &amp; engineer · Lisbon</Eyebrow>
            <Heading level={1} size="display">
              I build quiet software for loud problems.
            </Heading>
          </div>
          <Prose className={`flex flex-col gap-5 ${COL_6}`} data-offgrid>
            <p className={LEAD}>
              Fifteen years making tools for people who run things: release desks, hospital rotas, a city&apos;s bus
              timetable. Now independent, taking one project at a time.
            </p>
            <Sidenote>Currently booked until February 2027.</Sidenote>
            <div className="flex flex-wrap items-center gap-3">
              <LinkButton size="lg">Work with me</LinkButton>
              <LinkButton size="lg" variant="outline">
                Read the journal
              </LinkButton>
            </div>
          </Prose>
        </Container>
      </Section>
      <Section tone="alt">
        <Rail label="Now">
          <Cards cols={3}>
            {NOW.map(([label, title, text]) => (
              <Card key={title}>
                <CardContent className="flex flex-col gap-2.5">
                  <Eyebrow>{label}</Eyebrow>
                  <Heading level={3} size="item">
                    {title}
                  </Heading>
                  <p className="text-muted-foreground">{text}</p>
                </CardContent>
              </Card>
            ))}
          </Cards>
        </Rail>
      </Section>
      <Section>
        <Rail label="Selected work">
          <DatedList>
            <DatedRow
              href="#"
              date="2026"
              title="Lisbon bus timetable"
              text="Live departures for 600 stops, readable at arm's length."
              meta="Design + front end"
            />
            <DatedRow
              href="#"
              date="2025"
              title="Atlas release desk"
              text="One board from phone to 4K for a 40-person platform team."
              meta="Product design"
            />
            <DatedRow
              href="#"
              date="2023"
              title="Ward handover"
              text="Replaced a paper form used 9,000 times a day."
              meta="Research + design"
            />
            <DatedRow
              href="#"
              date="2021"
              title="Fieldstone type specimen"
              text="A printed and web specimen for a text family."
              meta="Art direction"
            />
          </DatedList>
        </Rail>
      </Section>
      <Section>
        <Rail label="Writing">
          <DatedList>
            <DatedRow href="#" date="Nov 12" title="The case for boring interfaces" meta="14 min" />
            <DatedRow href="#" date="Oct 03" title="Designing for the second screen in the room" meta="9 min" />
            <DatedRow href="#" date="Aug 19" title="What a nurse's pocket taught me about menus" meta="6 min" />
          </DatedList>
        </Rail>
      </Section>
      <Foot links={["GitHub", "Mastodon", "RSS"]}>Noor Haddad (fictional) · noor@example.com</Foot>
    </main>
  );
}
