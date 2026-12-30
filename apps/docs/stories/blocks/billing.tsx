import {
  Badge,
  Button,
  CopyButton,
  DescriptionDetails,
  DescriptionList,
  DescriptionTerm,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
  Meter,
  Steps,
  StepsItem,
} from "@omega24/polymorph";
import { RelativeTime } from "@omega24/polymorph/dates";
import { Price } from "@omega24/polymorph/site";
import { useState } from "react";
import type { ReactElement } from "react";

import { NOW } from "./format.ts";
import { BlockCard } from "./shared.tsx";

const PLANS = [
  { name: "Free", detail: "For trying it out", price: "$0", current: false },
  { name: "Pro", detail: "For a small team", price: "$12", current: true },
  { name: "Business", detail: "For many teams", price: "$48", current: false },
] as const;

// Lower is better for usage, so `optimum` is 0: below `low` is good, above `high` is the worst tone.
const USAGE = [
  { id: "usage-storage", label: "Storage", text: "7.2 of 10 GB", value: 7.2, max: 10, high: 8 },
  { id: "usage-calls", label: "API calls", text: "2,100 of 10,000", value: 2100, max: 10_000, high: 8000 },
] as const;

export function PlanBlock(): ReactElement {
  return (
    <BlockCard title="Plan and usage" description="Your plan and what you used this month.">
      <ItemGroup className="gap-2">
        {PLANS.map((plan) => (
          <Item key={plan.name} variant="outline" size="sm">
            <ItemContent>
              <ItemTitle>
                {plan.name}
                {plan.current ? <Badge variant="brand">Current</Badge> : null}
              </ItemTitle>
              <ItemDescription>{plan.detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Price amount={plan.price} note="per month" className="[&>span:first-child]:text-xl" />
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
      {USAGE.map((row) => (
        <div key={row.id} className="grid gap-2">
          <div className="flex justify-between text-sm">
            <span id={row.id}>{row.label}</span>
            <span className="text-muted-foreground">{row.text}</span>
          </div>
          <Meter
            aria-labelledby={row.id}
            value={row.value}
            max={row.max}
            low={row.max / 2}
            high={row.high}
            optimum={0}
          />
        </div>
      ))}
    </BlockCard>
  );
}

export function ApiKeyBlock(): ReactElement {
  return (
    <BlockCard title="API key" description="Use it to call the API from your server.">
      <InputGroup>
        <InputGroupInput aria-label="API key" readOnly defaultValue="sk_live_51Hx8Kq2eZvKYlo" />
        <InputGroupAddon align="inline-end">
          <CopyButton value="sk_live_51Hx8Kq2eZvKYlo" label="Copy" copiedLabel="Copied" variant="ghost" size="sm" />
        </InputGroupAddon>
      </InputGroup>
      <p className="text-sm text-muted-foreground">
        Created <RelativeTime date="2026-12-09T09:00:00Z" now={NOW} locale="en" />
      </p>
    </BlockCard>
  );
}

export function InvoiceBlock(): ReactElement {
  return (
    <BlockCard title="Latest invoice" description="Charged to the card ending 4242.">
      <DescriptionList>
        <DescriptionTerm>Number</DescriptionTerm>
        <DescriptionDetails>INV-2026-0042</DescriptionDetails>
        <DescriptionTerm>Date</DescriptionTerm>
        <DescriptionDetails>1 December 2026</DescriptionDetails>
        <DescriptionTerm>Amount</DescriptionTerm>
        <DescriptionDetails>$12.00</DescriptionDetails>
        <DescriptionTerm>Status</DescriptionTerm>
        <DescriptionDetails>
          <Badge variant="brand">Paid</Badge>
        </DescriptionDetails>
      </DescriptionList>
      <Button asChild variant="outline">
        <a href="#invoice-pdf">Download PDF</a>
      </Button>
    </BlockCard>
  );
}

const STEPS = [
  { name: "Account", text: "Your account is ready." },
  { name: "Workspace", text: "Your workspace is ready." },
  { name: "Invite", text: "Invite your team. Everybody can join with a link." },
  { name: "Launch", text: "Review the settings and go live." },
] as const;

export function OnboardingBlock(): ReactElement {
  const [step, setStep] = useState(2);
  const last = STEPS.length - 1;
  return (
    <BlockCard title="Get started" description="Four steps to your first launch.">
      <Steps aria-label="Onboarding">
        {STEPS.map((item, index) => {
          let state: "done" | "current" | "todo" = "todo";
          if (index < step) {
            state = "done";
          } else if (index === step) {
            state = "current";
          }
          return (
            <StepsItem key={item.name} state={state}>
              {item.name}
            </StepsItem>
          );
        })}
      </Steps>
      <p className="text-sm text-muted-foreground">{STEPS[step]?.text}</p>
      <Button
        disabled={step === last}
        onClick={() => {
          setStep(Math.min(step + 1, last));
        }}
      >
        Continue
      </Button>
    </BlockCard>
  );
}
