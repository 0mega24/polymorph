import { Button, Field, FieldGroup, FieldLabel, Input, toast } from "@omega24/polymorph";
import { ColorInput, FileDrop, NumberInput, TagsInput } from "@omega24/polymorph/inputs";
import { useState } from "react";
import type { ReactElement } from "react";

import { BlockCard } from "./shared.tsx";

const SUGGESTIONS = ["design", "news", "release", "guide"];
const SWATCHES = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b"];

/** The fields that the browser keeps itself, so the block holds no state for them. */
function ExtraFields(): ReactElement {
  return (
    <>
      <Field>
        <FieldLabel htmlFor="content-cover">Cover image</FieldLabel>
        <FileDrop
          id="content-cover"
          name="cover"
          accept="image/*"
          label="Drop an image here or choose a file"
          hint="PNG or JPG, up to 5 MB"
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="content-date">Publish date</FieldLabel>
        <Input id="content-date" name="date" type="date" defaultValue="2026-03-20" />
      </Field>
      <Field>
        <FieldLabel htmlFor="content-comments">Max comments</FieldLabel>
        <NumberInput
          id="content-comments"
          name="comments"
          min={0}
          max={500}
          step={10}
          defaultValue={100}
          decrementLabel="Decrease"
          incrementLabel="Increase"
        />
      </Field>
    </>
  );
}

export function ContentEditorBlock(): ReactElement {
  const [title, setTitle] = useState("Spring release notes");
  const [tags, setTags] = useState(["release"]);
  const [accent, setAccent] = useState(SWATCHES[0] ?? "#2563eb");
  return (
    <BlockCard title="Content editor" description="Edit a post before you publish it.">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          toast.success(`Saved "${title}"`);
        }}
      >
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="content-title">Title</FieldLabel>
            <Input
              id="content-title"
              name="title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
              }}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="content-tags">Tags</FieldLabel>
            <TagsInput
              id="content-tags"
              name="tags"
              value={tags}
              onValueChange={setTags}
              suggestions={SUGGESTIONS}
              placeholder="Add a tag"
              removeLabel={(tag) => `Remove ${tag}`}
              countLabel={(count) => `${count} tags`}
            />
          </Field>
          <ExtraFields />
          <Field>
            <FieldLabel htmlFor="content-accent">Accent</FieldLabel>
            <ColorInput
              id="content-accent"
              name="accent"
              value={accent}
              onValueChange={setAccent}
              pickerLabel="Pick accent colour"
              swatches={SWATCHES}
            />
          </Field>
          <Button type="submit">Save</Button>
        </FieldGroup>
      </form>
    </BlockCard>
  );
}
