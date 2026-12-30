import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Card,
  CardContent,
  Heading,
  Table,
  TableBody,
  TableCell,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@omega24/polymorph";
import { Rating } from "@omega24/polymorph/inputs";
import { Container, Eyebrow, Price, Prose, Section, Sidenote } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { Art, Lamp } from "../art.tsx";
import type { ArtVariant } from "../art.tsx";
import { COL_5, COL_7, Cards, Foot, LinkButton, Nav, Rail, SMALL, SPLIT } from "../chrome.tsx";

const COLOURS = [
  ["Signal", "#e5482a"],
  ["Graphite", "#2b2b2b"],
  ["Bone", "#ece7dd"],
  ["Sage", "#8a9a7b"],
] as const;

const SPECS = [
  ["Height", "48 cm (desk) · 72 cm (tall)"],
  ["Reach", "41 cm"],
  ["Weight", "2.9 kg"],
  ["Light output", "900 lm · 2700 K · CRI 97"],
  ["Power", "9 W LED · 100–240 V"],
] as const;

const REVIEWS = [
  [5, "“The dial is the best control on anything I own. Turns like a good camera lens.”", "Priya, Leeds"],
  [5, "“No glare on the monitor, which no other lamp has managed.”", "Jonas, Aarhus"],
  [4, "“Heavy base, as promised. I wish the cable came in black.”", "Camille, Lyon"],
] as const;

const PAIRS: readonly { v: ArtVariant; name: string; price: string }[] = [
  { v: "v2", name: "Ledge shelf", price: "€120" },
  { v: "v5", name: "Tray, oak", price: "€45" },
  { v: "v3", name: "Cable clip ×4", price: "€12" },
  { v: "v6", name: "Arc floor", price: "€520" },
];

export function Product(): ReactElement {
  return (
    <main>
      <Nav
        brand="Halde"
        links={["Lighting", "Furniture", "Objects", "Journal"]}
        current="Lighting"
        action={
          <LinkButton size="sm" variant="outline">
            Cart (0)
          </LinkButton>
        }
      />
      <Section className="pt-8">
        <Container className={`${SPLIT} @expanded/section:items-start`}>
          <div className={COL_7}>
            <div className="grid aspect-square place-items-center rounded-lg bg-card p-8">
              <Lamp />
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {(["v1", "v3", "v5", "v6"] as const).map((v) => (
                <Art key={v} v={v} shape="sq" />
              ))}
            </div>
          </div>
          <div className={`flex flex-col gap-5 ${COL_5}`}>
            <Eyebrow>Desk lighting · In stock</Eyebrow>
            <Heading level={1} size="title">
              Arc 2 desk lamp
            </Heading>
            <div className="flex flex-wrap items-baseline gap-3">
              <Price amount="€340" className="text-4xl" />
              <span className="text-muted-foreground">or €28 a month for 12 months</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Rating value={4.8} label="4.8 out of 5 stars" tone="brand" />
              <span className="font-numeral">4.8</span>
              <a href="#" className="text-muted-foreground">
                212 reviews
              </a>
            </div>
            <Prose>
              <p>
                A single steel arm and a spun-aluminium shade that puts 900 lumens on the desk and none in your eyes.
                One dial: on, off, and everything between.
              </p>
              <Sidenote>Dims to 1% without flicker, measured at 1,000 fps.</Sidenote>
            </Prose>
            <div className="flex flex-col gap-2">
              <Eyebrow>Colour — Signal</Eyebrow>
              <ToggleGroup type="single" variant="swatch" defaultValue="Signal" aria-label="Colour">
                {COLOURS.map(([name, color]) => (
                  <ToggleGroupItem key={name} value={name} color={color} aria-label={name} />
                ))}
              </ToggleGroup>
            </div>
            <div className="flex flex-col gap-2">
              <Eyebrow>Size</Eyebrow>
              <ToggleGroup type="single" variant="segmented" defaultValue="desk" aria-label="Size">
                <ToggleGroupItem value="desk">Desk · 48 cm</ToggleGroupItem>
                <ToggleGroupItem value="tall">Tall · 72 cm</ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div className="flex flex-col gap-2">
              <LinkButton size="lg" className="w-full">
                Add to cart
              </LinkButton>
              <LinkButton size="lg" variant="outline" className="w-full">
                Save for later
              </LinkButton>
            </div>
            <p className={SMALL}>Free delivery in 3–5 days. 60-day returns. Ten-year warranty on the arm.</p>
            <Accordion type="single" collapsible defaultValue="materials">
              <AccordionItem value="materials">
                <AccordionTrigger>Materials</AccordionTrigger>
                <AccordionContent>
                  Powder-coated steel arm, spun aluminium shade, cast-iron base, braided textile cable (2 m).
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="shipping">
                <AccordionTrigger>Shipping and returns</AccordionTrigger>
                <AccordionContent>
                  Ships flat in recycled card. Return within 60 days for a full refund; we collect.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="light">
                <AccordionTrigger>Light</AccordionTrigger>
                <AccordionContent>
                  LED, 2700 K, CRI 97, 900 lm, 9 W. Replaceable module, standard GU10 fitting.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </Container>
      </Section>
      <Section tone="alt">
        <Rail label="Specifications">
          <Table scrollLabel="Specifications">
            <TableBody>
              {SPECS.map(([name, value]) => (
                <TableRow key={name}>
                  <TableCell className="ps-0">{name}</TableCell>
                  <TableCell className="font-numeral">{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Rail>
      </Section>
      <Section>
        <Rail label="Reviews · 4.8">
          <Cards cols={3}>
            {REVIEWS.map(([stars, quote, who]) => (
              <Card key={who}>
                <CardContent className="flex flex-col gap-2.5">
                  <Rating value={stars} label={`${stars} out of 5 stars`} tone="brand" />
                  <blockquote>{quote}</blockquote>
                  <p className={SMALL}>{who}</p>
                </CardContent>
              </Card>
            ))}
          </Cards>
        </Rail>
      </Section>
      <Section className="pt-0">
        <Container className="flex flex-col gap-8">
          <Eyebrow>Pairs well with</Eyebrow>
          <Cards cols={4}>
            {PAIRS.map((pair) => (
              <Card key={pair.name}>
                <CardContent className="flex flex-col gap-2.5">
                  <Art v={pair.v} shape="sq" />
                  <Heading level={3} size="item">
                    <a href="#">{pair.name}</a>
                  </Heading>
                  <span className="font-numeral text-muted-foreground">{pair.price}</span>
                </CardContent>
              </Card>
            ))}
          </Cards>
        </Container>
      </Section>
      <Foot links={["Stores", "Care guide", "Trade"]}>© 2026 Halde (fictional) · Porto</Foot>
    </main>
  );
}
