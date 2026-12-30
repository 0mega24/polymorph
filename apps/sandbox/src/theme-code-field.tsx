import { Button, Cluster, CopyButton, Field, FieldDescription, FieldLabel, Input } from "@omega24/polymorph";
import { DEFAULT_CONFIG, encode, isPresetCode, randomConfig } from "@omega24/polymorph/preset";
import { useId, useState } from "react";
import type { ReactElement } from "react";

import { setTheme, themeLink } from "./theme.ts";

/** The code itself: paste one to use it, or copy a link that opens the app in this theme. */
export function ThemeCodeField({ code }: { readonly code: string }): ReactElement {
  const id = useId();
  const [draft, setDraft] = useState<string>();
  const invalid = draft !== undefined && !isPresetCode(draft);
  return (
    <Field data-invalid={invalid || undefined}>
      <FieldLabel htmlFor={id}>Theme code</FieldLabel>
      <Input
        id={id}
        className="font-mono"
        value={draft ?? code}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={invalid || undefined}
        aria-describedby={`${id}-help`}
        onChange={(event) => {
          const next = event.target.value.trim();
          const valid = isPresetCode(next);
          setDraft(valid ? undefined : next);
          if (valid) {
            setTheme(next);
          }
        }}
        onBlur={() => {
          setDraft(undefined);
        }}
      />
      <FieldDescription id={`${id}-help`}>
        {invalid ? "Not a theme code yet." : "The whole look is this one code. Paste another to use it."}
      </FieldDescription>
      <Cluster gap="sm">
        <CopyButton size="sm" value={themeLink(code)} label="Copy link" copiedLabel="Copied" />
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setTheme(encode(randomConfig()));
          }}
        >
          Shuffle
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setTheme(encode(DEFAULT_CONFIG));
          }}
        >
          Reset
        </Button>
      </Cluster>
    </Field>
  );
}
