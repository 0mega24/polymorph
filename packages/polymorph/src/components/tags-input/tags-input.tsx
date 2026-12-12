"use client";

import { useId, useRef, useState } from "react";
import type { ComponentProps, FocusEvent, KeyboardEvent, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { InputGroup, InputGroupInput } from "../input-group/input-group.tsx";
import { Tag } from "../tag/tag.tsx";

export type TagsInputProps = Omit<ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "list"> & {
  value: readonly string[];
  onValueChange: (value: string[]) => void;
  suggestions?: readonly string[];
  removeLabel: (tag: string) => string;
  countLabel: (count: number) => string;
};

function Suggestions({ id, items }: { id: string; items: readonly string[] }): ReactElement {
  return (
    <datalist id={id}>
      {items.map((tag) => (
        // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- the value is the option's text
        <option key={tag} value={tag} />
      ))}
    </datalist>
  );
}

type Editing = Pick<TagsInputProps, "value" | "onValueChange" | "onKeyDown" | "onBlur">;

/** The typed text and the keys that turn it into tags. */
function useEditing({ value, onValueChange, onKeyDown, onBlur }: Editing): {
  text: string;
  setText: (text: string) => void;
  handleKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  handleBlur: (event: FocusEvent<HTMLInputElement>) => void;
} {
  const [text, setText] = useState("");

  const commit = (): void => {
    const tag = text.trim();
    if (tag !== "" && !value.includes(tag)) {
      onValueChange([...value, tag]);
    }
    setText("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    onKeyDown?.(event);
    // Enter while an IME composes only confirms the composition.
    if (event.defaultPrevented || event.nativeEvent.isComposing) {
      return;
    }
    if (event.key === "," || (event.key === "Enter" && text.trim() !== "")) {
      event.preventDefault();
      commit();
    } else if (event.key === "Backspace" && text === "" && value.length > 0) {
      onValueChange(value.slice(0, -1));
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>): void => {
    onBlur?.(event);
    commit();
  };

  return { text, setText, handleKeyDown, handleBlur };
}

/** A field for several short values: Enter or comma adds the typed text as a chip, each chip has a remove button. */
export function TagsInput(ownProps: TagsInputProps): ReactElement {
  const {
    className,
    value,
    onValueChange,
    suggestions,
    removeLabel,
    countLabel,
    name,
    disabled,
    onKeyDown,
    onBlur,
    ...props
  } = useDefaults("TagsInput", ownProps);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const { text, setText, handleKeyDown, handleBlur } = useEditing({ value, onValueChange, onKeyDown, onBlur });

  return (
    <InputGroup data-slot="tags-input" disabled={disabled} className={cn("flex-wrap gap-1.5 p-1.5", className)}>
      {value.map((tag) => (
        <Tag
          key={tag}
          variant="secondary"
          removeLabel={removeLabel(tag)}
          onRemove={() => {
            onValueChange(value.filter((other) => other !== tag));
            inputRef.current?.focus();
          }}
        >
          {tag}
        </Tag>
      ))}
      <InputGroupInput
        {...props}
        ref={inputRef}
        disabled={disabled}
        list={suggestions === undefined ? undefined : listId}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
        }}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className="h-7 min-w-24 basis-24 px-1.5"
      />
      {suggestions === undefined ? null : <Suggestions id={listId} items={suggestions} />}
      {value.map((tag) => (
        <input key={tag} type="hidden" name={name} value={tag} />
      ))}
      <output aria-live="polite" className="sr-only">
        {countLabel(value.length)}
      </output>
    </InputGroup>
  );
}
