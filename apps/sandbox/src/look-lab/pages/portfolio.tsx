import { Card, CardContent, Heading, Stat, ToggleGroup, ToggleGroupItem } from "@omega24/polymorph";
import { Container, Eyebrow, Section } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { Art } from "../art.tsx";
import type { ArtVariant } from "../art.tsx";
import { Cards, Foot, LinkButton, Nav, Rail } from "../chrome.tsx";

const WORK: readonly { v: ArtVariant; name: string; kind: string; text: string }[] = [
  { v: "v4", name: "Kestrel Bikes", kind: "Identity · 2026", text: "A frame you can read from across the street." },
  { v: "v2", name: "Halde", kind: "Product · 2025", text: "Lighting brand, packaging and the Arc 2 manual." },
  { v: "v3", name: "Fieldstone", kind: "Type · 2024", text: "A text family in four weights for long reading." },
  {
    v: "v5",
    name: "Quarry Payments",
    kind: "Identity · 2024",
    text: "One colour, one shape, one rule for using both.",
  },
];

const CASE = [
  ["Challenge", "Six frame models that looked identical in photos and at the shop door."],
  ["Approach", "A numbering system painted on the top tube, set in a custom stencil cut."],
] as const;

const CLIENTS = ["Kestrel", "Halde", "Fieldstone", "Quarry", "Northwind", "Lumen", "Brightwater", "Orbital"];

export function Portfolio(): ReactElement {
  return (
    <main>
      <Nav
        brand="Okoro Studio"
        links={["Work", "Studio", "Notes", "Contact"]}
        current="Work"
        action={<LinkButton size="sm">Start a project</LinkButton>}
      />
      <Section>
        <Container className="flex flex-col gap-5">
          <Eyebrow>Independent design studio · Since 2014</Eyebrow>
          <Heading level={1} size="display">
            Identity, product and type for companies that make physical things.
          </Heading>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container className="flex flex-col gap-8">
          <ToggleGroup type="single" variant="chip" defaultValue="all" aria-label="Filter work">
            {["All · 24", "Identity", "Product", "Type", "Print"].map((name) => (
              <ToggleGroupItem key={name} value={name.toLowerCase()}>
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Cards cols={2}>
            {WORK.map((item) => (
              <Card key={item.name}>
                <CardContent className="flex flex-col gap-2.5">
                  <Art v={item.v} />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <Heading level={3} size="item">
                      <a href="#">{item.name}</a>
                    </Heading>
                    <Eyebrow>{item.kind}</Eyebrow>
                  </div>
                  <p className="text-muted-foreground">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </Cards>
        </Container>
      </Section>
      <Section tone="alt">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <Eyebrow>Case study</Eyebrow>
            <Heading>Kestrel Bikes: a frame you can read.</Heading>
          </div>
          <Art v="v1" shape="wide" />
          <Cards cols={3}>
            {CASE.map(([label, text]) => (
              <Card key={label}>
                <CardContent className="flex flex-col gap-2.5">
                  <Eyebrow>{label}</Eyebrow>
                  <p>{text}</p>
                </CardContent>
              </Card>
            ))}
            <Card>
              <CardContent className="flex flex-col gap-2.5">
                <Eyebrow>Outcome</Eyebrow>
                <Stat value="+31%" label="more correct first fittings in the first season." size="lg" />
              </CardContent>
            </Card>
          </Cards>
        </Container>
      </Section>
      <Section>
        <Rail label="Clients">
          <Cards cols={4}>
            {CLIENTS.map((name) => (
              <b key={name}>{name}</b>
            ))}
          </Cards>
        </Rail>
      </Section>
      <Foot links={["Instagram", "Are.na", "Careers"]}>Okoro Studio (fictional) · Lagos and Berlin</Foot>
    </main>
  );
}
