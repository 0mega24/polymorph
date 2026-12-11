import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  NativeSelect,
  NativeSelectOption,
  Textarea,
} from "@omega24/polymorph";
import { useState } from "react";
import type { ReactElement } from "react";

const HANDLE = /^[a-z0-9-]{3,20}$/u;

function HandleField(): ReactElement {
  const [handle, setHandle] = useState("ana-okafor");
  const handleError = HANDLE.test(handle) ? undefined : "3–20 lowercase letters, numbers or dashes.";
  return (
    <Field orientation="responsive" data-invalid={handleError === undefined ? undefined : true}>
      <FieldLabel htmlFor="handle">Handle</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>atlas.app/</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          id="handle"
          value={handle}
          aria-invalid={handleError !== undefined}
          onChange={(event) => {
            setHandle(event.target.value);
          }}
        />
      </InputGroup>
      <FieldError errors={handleError === undefined ? [] : [{ message: handleError }]} />
    </Field>
  );
}

export function ProfileCard(): ReactElement {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Labels sit above fields on phones and beside them on wider cards.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field orientation="responsive">
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input id="name" defaultValue="Ana Okafor" autoComplete="name" />
          </Field>
          <HandleField />
          <Field orientation="responsive">
            <FieldLabel htmlFor="timezone">Time zone</FieldLabel>
            <NativeSelect id="timezone" defaultValue="Europe/Berlin">
              <NativeSelectOption value="America/New_York">New York (UTC−5)</NativeSelectOption>
              <NativeSelectOption value="Europe/Berlin">Berlin (UTC+1)</NativeSelectOption>
              <NativeSelectOption value="Asia/Tokyo">Tokyo (UTC+9)</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor="bio">Bio</FieldLabel>
            <Textarea id="bio" defaultValue="Product lead. Ships things that work on phones and on 4K." />
            <FieldDescription>Shown on your profile and in mentions.</FieldDescription>
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  );
}
