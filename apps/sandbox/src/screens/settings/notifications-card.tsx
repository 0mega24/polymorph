import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  RadioGroup,
  RadioGroupItem,
  Switch,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

const EVENTS = [
  { id: "mentions", label: "Mentions", checked: true },
  { id: "reviews", label: "Review requests", checked: true },
  { id: "releases", label: "Release updates", checked: false },
] as const;

function DigestOptions(): ReactElement {
  return (
    <RadioGroup defaultValue="daily" aria-label="Digest frequency">
      {["Off", "Daily", "Weekly"].map((option) => (
        <Field key={option} orientation="horizontal">
          <RadioGroupItem id={`digest-${option}`} value={option.toLowerCase()} />
          <FieldLabel htmlFor={`digest-${option}`}>{option}</FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  );
}

export function NotificationsCard(): ReactElement {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Every row is a full-width tap target on touch screens.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="push">Push notifications</FieldLabel>
              <FieldDescription>On this device only.</FieldDescription>
            </FieldContent>
            <Switch id="push" defaultChecked />
          </Field>
          <FieldSet>
            <FieldLegend>Email me about</FieldLegend>
            {EVENTS.map((event) => (
              <Field key={event.id} orientation="horizontal">
                <Checkbox id={`email-${event.id}`} defaultChecked={event.checked} />
                <FieldLabel htmlFor={`email-${event.id}`}>{event.label}</FieldLabel>
              </Field>
            ))}
          </FieldSet>
          <FieldSet>
            <FieldLegend>Digest</FieldLegend>
            <DigestOptions />
          </FieldSet>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
