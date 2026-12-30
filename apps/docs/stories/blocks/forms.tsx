import {
  Button,
  Checkbox,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  NativeSelect,
  NativeSelectOption,
  Slider,
  Textarea,
} from "@omega24/polymorph";
import { PasswordInput } from "@omega24/polymorph/inputs";
import { useState } from "react";
import type { ReactElement } from "react";

import { usd } from "./format.ts";
import { BlockCard } from "./shared.tsx";

const METHODS = ["Bank transfer", "PayPal", "Debit card"] as const;
const FIRST_AMOUNT = 250;
const MAX_AMOUNT = 1000;
const AMOUNT_STEP = 50;

export function PayoutBlock(): ReactElement {
  const [amount, setAmount] = useState(FIRST_AMOUNT);
  return (
    <BlockCard title="Payout threshold" description="Pay out when your balance reaches this amount.">
      <Field>
        <FieldLabel htmlFor="payout-method">Method</FieldLabel>
        <NativeSelect id="payout-method" defaultValue={METHODS[0]}>
          {METHODS.map((method) => (
            <NativeSelectOption key={method}>{method}</NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <Field>
        <FieldLabel id="payout-amount-label">Amount: {usd(amount)}</FieldLabel>
        <Slider
          aria-labelledby="payout-amount-label"
          value={[amount]}
          min={AMOUNT_STEP}
          max={MAX_AMOUNT}
          step={AMOUNT_STEP}
          onValueChange={([next]) => {
            setAmount(next ?? FIRST_AMOUNT);
          }}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="payout-note">Note</FieldLabel>
        <Textarea id="payout-note" defaultValue="Pay out on the first Monday of the month." />
      </Field>
      <Button>Save threshold</Button>
    </BlockCard>
  );
}

const ASSETS = ["BTC", "ETH", "SOL"] as const;
const PRICES = { BTC: 64_000, ETH: 3200, SOL: 150 } as const;
const DECIMALS = 4;

export function BuyBlock(): ReactElement {
  const [amount, setAmount] = useState("250");
  const [asset, setAsset] = useState<(typeof ASSETS)[number]>("BTC");
  const value = Number(amount);
  const estimate = amount.trim() === "" || Number.isNaN(value) ? "-" : (value / PRICES[asset]).toFixed(DECIMALS);
  return (
    <BlockCard title="Buy" description="Spend dollars, get an asset at today's fixed rate.">
      <Field>
        <FieldLabel htmlFor="buy-amount">Amount</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            id="buy-amount"
            inputMode="decimal"
            value={amount}
            onChange={(event) => {
              setAmount(event.target.value);
            }}
          />
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="buy-asset">Asset</FieldLabel>
        <NativeSelect
          id="buy-asset"
          value={asset}
          onChange={(event) => {
            setAsset(ASSETS.find((name) => name === event.target.value) ?? asset);
          }}
        >
          {ASSETS.map((name) => (
            <NativeSelectOption key={name}>{name}</NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        You get about{" "}
        <strong className="font-numeral text-foreground">
          {estimate} {asset}
        </strong>
      </p>
      <Button>Review order</Button>
    </BlockCard>
  );
}

export function SignInBlock(): ReactElement {
  return (
    <BlockCard title="Sign in" description="Use the email you signed up with.">
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="sign-in-email">Email</FieldLabel>
            <Input id="sign-in-email" type="email" autoComplete="email" defaultValue="ada@example.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sign-in-password">Password</FieldLabel>
            <PasswordInput id="sign-in-password" autoComplete="current-password" defaultValue="correct horse" />
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="sign-in-remember" defaultChecked />
            <FieldLabel htmlFor="sign-in-remember">Keep me signed in</FieldLabel>
          </Field>
          <Button>Sign in</Button>
        </FieldGroup>
      </form>
    </BlockCard>
  );
}
