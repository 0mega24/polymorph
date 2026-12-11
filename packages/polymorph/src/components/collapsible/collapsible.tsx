"use client";

import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { useDefaults } from "../../provider/defaults.ts";

export function Collapsible(ownProps: ComponentProps<typeof CollapsiblePrimitive.Root>): ReactElement {
  const props = useDefaults("Collapsible", ownProps);
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

export function CollapsibleTrigger(ownProps: ComponentProps<typeof CollapsiblePrimitive.Trigger>): ReactElement {
  const props = useDefaults("CollapsibleTrigger", ownProps);
  return <CollapsiblePrimitive.Trigger data-slot="collapsible-trigger" {...props} />;
}

export function CollapsibleContent(ownProps: ComponentProps<typeof CollapsiblePrimitive.Content>): ReactElement {
  const props = useDefaults("CollapsibleContent", ownProps);
  return <CollapsiblePrimitive.Content data-slot="collapsible-content" {...props} />;
}
