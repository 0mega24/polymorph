import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Kbd,
  KbdGroup,
  Toggle,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

const SHORTCUTS = [
  ["Reply", "R"],
  ["Archive", "E"],
  ["Search", "/"],
  ["Command menu", "⌘ K"],
] as const;

function ShortcutList(): ReactElement {
  return (
    <ul className="grid gap-2">
      {SHORTCUTS.map(([label, keys]) => (
        <li key={label} className="flex justify-between gap-4">
          {label}
          <KbdGroup alwaysShow>
            {keys.split(" ").map((key) => (
              <Kbd key={key}>{key}</Kbd>
            ))}
          </KbdGroup>
        </li>
      ))}
    </ul>
  );
}

export function AdvancedCard(): ReactElement {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Advanced</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible>
          <AccordionItem value="shortcuts">
            <AccordionTrigger>Keyboard shortcuts</AccordionTrigger>
            <AccordionContent>
              <ShortcutList />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="labs">
            <AccordionTrigger>Labs</AccordionTrigger>
            <AccordionContent className="flex flex-wrap gap-2">
              <Toggle variant="outline" aria-label="Enable AI summaries">
                AI summaries
              </Toggle>
              <Toggle variant="outline" aria-label="Enable offline mode" defaultPressed>
                Offline mode
              </Toggle>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <Collapsible className="mt-4">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm">
              Show diagnostics
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 text-sm text-muted-foreground">
            Build 2.4.0-rc.3 · Session store v2 · Region eu-central
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
