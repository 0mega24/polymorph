import {
  Button,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@omega24/polymorph";
import type { ReactElement } from "react";

import { ThemeFields } from "./theme-fields.tsx";

function toggleDark(): void {
  const root = document.documentElement;
  const systemDark = globalThis.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = !(root.classList.contains("dark") || (systemDark && !root.classList.contains("light")));
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
}

/** The theme controls beside the page: no backdrop, so every change shows on the app at once. */
export function ThemePanel(): ReactElement {
  return (
    <div className="flex items-center gap-2">
      <Button size="sm" variant="ghost" onClick={toggleDark}>
        Dark
      </Button>
      <Sheet>
        <SheetTrigger asChild>
          <Button size="sm" variant="outline">
            Theme
          </Button>
        </SheetTrigger>
        <SheetContent backdrop="none" size="sm" className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Theme</SheetTitle>
            <SheetDescription>Every change shows on the app at once.</SheetDescription>
          </SheetHeader>
          <div className="p-4 pt-0">
            <ThemeFields />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
