"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

/** Shape of a react-hook-form / Standard Schema error. */
export type FieldErrorItem = { message?: string | undefined } | undefined;

export type FieldErrorProps = ComponentProps<"div"> & {
  /** Messages to show when there are no children; duplicates are shown once, several as a list. */
  errors?: readonly FieldErrorItem[] | undefined;
};

function messagesOf(errors: readonly FieldErrorItem[]): string[] {
  return [...new Set(errors.flatMap((item) => (item?.message === undefined ? [] : [item.message])))];
}

function errorContent(errors: readonly FieldErrorItem[]): ReactNode {
  const messages = messagesOf(errors);
  if (messages.length <= 1) {
    return messages[0];
  }
  return (
    <ul className="ms-4 flex list-disc flex-col gap-1">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}

/** Announced as an alert. Renders nothing without children or error messages. */
export function FieldError(ownProps: FieldErrorProps): ReactElement | null {
  const { className, children, errors = [], ...props } = useDefaults("FieldError", ownProps);
  const content = children ?? errorContent(errors);
  if (content === undefined || content === null || content === false || content === "") {
    return null;
  }
  return (
    <div
      role="alert"
      data-slot="field-error"
      className={cn("text-sm font-normal text-destructive", className)}
      {...props}
    >
      {content}
    </div>
  );
}
