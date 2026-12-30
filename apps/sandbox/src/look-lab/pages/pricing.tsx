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
  TableHead,
  TableHeader,
  TableRow,
  ToggleGroup,
  ToggleGroupItem,
} from "@omega24/polymorph";
import { Container, Eyebrow, Price, Section } from "@omega24/polymorph/site";
import type { ReactElement } from "react";

import { Cards, Foot, LinkButton, Nav, Rail } from "../chrome.tsx";

const PLANS = [
  {
    name: "Starter",
    amount: "€0",
    note: undefined,
    text: "For one team shipping on its own schedule.",
    items: ["Up to 10 people", "3 active releases", "Phone and desktop apps"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Team · most popular",
    amount: "€12",
    note: "/ release / month",
    text: "For product orgs running releases in parallel.",
    items: ["Unlimited people", "Unlimited releases", "Wall display mode", "Automations and webhooks"],
    cta: "Start a 30-day trial",
    featured: true,
  },
  {
    name: "Enterprise",
    amount: "Custom",
    note: undefined,
    text: "For companies with audit and SSO needs.",
    items: ["SAML SSO and SCIM", "Audit log export", "99.95% uptime SLA"],
    cta: "Talk to sales",
    featured: false,
  },
] as const;

const COMPARE = [
  ["People", "10", "Unlimited", "Unlimited"],
  ["Active releases", "3", "Unlimited", "Unlimited"],
  ["Wall display mode", "—", "✓", "✓"],
  ["Automations", "—", "50 / month", "Unlimited"],
  ["SSO and audit log", "—", "—", "✓"],
] as const;

export function Pricing(): ReactElement {
  return (
    <main>
      <Nav
        brand="Atlas"
        links={["Product", "Customers", "Pricing", "Docs"]}
        current="Pricing"
        action={<LinkButton size="sm">Book a demo</LinkButton>}
      />
      <Section>
        <Container className="flex flex-col gap-5">
          <Eyebrow>Pricing</Eyebrow>
          <Heading level={1} size="display">
            Pay for releases, not seats.
          </Heading>
          <ToggleGroup type="single" variant="segmented" defaultValue="monthly" aria-label="Billing period">
            <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
            <ToggleGroupItem value="yearly">Yearly · save 20%</ToggleGroupItem>
          </ToggleGroup>
        </Container>
      </Section>
      <Section className="pt-0">
        <Container>
          <Cards cols={3}>
            {PLANS.map((plan) => (
              <Card key={plan.name} variant={plan.featured ? "featured" : "default"}>
                <CardContent className="flex flex-col gap-2.5">
                  <Eyebrow>{plan.name}</Eyebrow>
                  <Price amount={plan.amount} note={plan.note} />
                  <p className="text-muted-foreground">{plan.text}</p>
                  <ul className="flex list-none flex-col gap-2">
                    {plan.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span aria-hidden="true" className="font-bold">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <LinkButton size="lg" variant={plan.featured ? "default" : "outline"}>
                    {plan.cta}
                  </LinkButton>
                </CardContent>
              </Card>
            ))}
          </Cards>
        </Container>
      </Section>
      <Section tone="alt">
        <Rail label="Compare">
          <Table scrollLabel="Compare plans">
            <TableHeader>
              <TableRow>
                {["Feature", "Starter", "Team", "Enterprise"].map((name) => (
                  <TableHead key={name} className="ps-0 eyebrow first:ps-0">
                    {name}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {COMPARE.map(([feature, ...cells]) => (
                <TableRow key={feature}>
                  <TableCell className="ps-0">{feature}</TableCell>
                  {cells.map((cell, index) => (
                    <TableCell key={index} className="font-numeral">
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Rail>
      </Section>
      <Section>
        <Rail label="Questions">
          <Accordion type="single" collapsible defaultValue="release">
            <AccordionItem value="release">
              <AccordionTrigger>What counts as a release?</AccordionTrigger>
              <AccordionContent>
                Anything with a target date and at least one ticket. Archived releases are free.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="switch">
              <AccordionTrigger>Can I switch plans later?</AccordionTrigger>
              <AccordionContent>Yes, at any time. We prorate to the day.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="discount">
              <AccordionTrigger>Do you offer discounts for non-profits?</AccordionTrigger>
              <AccordionContent>Team is free for registered non-profits and open-source projects.</AccordionContent>
            </AccordionItem>
          </Accordion>
        </Rail>
      </Section>
      <Foot links={["Terms", "Privacy"]}>© 2026 Atlas Labs (fictional)</Foot>
    </main>
  );
}
