import { Button, Field, FieldGroup, FieldLabel, Input } from "@omega24/polymorph";
import { OtpInput, PasswordInput, PasswordStrength } from "@omega24/polymorph/inputs";
import { useState } from "react";
import type { ReactElement } from "react";

import { passwordScore } from "./password-score.ts";
import { BlockCard } from "./shared.tsx";

const LABELS = ["Too weak", "Weak", "Fair", "Good", "Strong"] as const;
const MIN_SCORE = 2;
const CODE_LENGTH = 6;

export function SignUpBlock(): ReactElement {
  const [password, setPassword] = useState("");
  const score = passwordScore(password);
  return (
    <BlockCard title="Create account" description="Start with your name, email and a strong password.">
      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="sign-up-name">Name</FieldLabel>
            <Input id="sign-up-name" autoComplete="name" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sign-up-email">Email</FieldLabel>
            <Input id="sign-up-email" type="email" autoComplete="email" />
          </Field>
          <Field>
            <FieldLabel htmlFor="sign-up-password">Password</FieldLabel>
            <PasswordInput
              id="sign-up-password"
              autoComplete="new-password"
              aria-describedby="sign-up-strength"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
              }}
            />
            <PasswordStrength id="sign-up-strength" score={score} labels={LABELS} />
          </Field>
          <Button disabled={score < MIN_SCORE}>Create account</Button>
        </FieldGroup>
      </form>
    </BlockCard>
  );
}

export function TwoFactorBlock(): ReactElement {
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState(false);
  return (
    <BlockCard title="Check your phone" description="We sent a 6-digit code to •••• 42.">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setVerified(true);
        }}
      >
        <FieldGroup>
          {/* G1 Steps: replace this line with the Steps part when G1 merges. */}
          <p className="text-sm text-muted-foreground">Step 2 of 2</p>
          <Field>
            <FieldLabel htmlFor="two-factor-code">Code</FieldLabel>
            <OtpInput
              id="two-factor-code"
              name="code"
              length={CODE_LENGTH}
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setVerified(false);
              }}
            />
          </Field>
          <Button disabled={code.length < CODE_LENGTH}>Verify</Button>
          <Button type="button" variant="ghost">
            Send a new code
          </Button>
          <output className="text-sm">{verified ? "Code accepted. You are signed in." : ""}</output>
        </FieldGroup>
      </form>
    </BlockCard>
  );
}
