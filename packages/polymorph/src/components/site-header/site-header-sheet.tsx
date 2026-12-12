"use client";

import type { ReactElement, ReactNode } from "react";

import { menuGlyph } from "../../icons/builtin/menu.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { Button } from "../button/button.tsx";
import { SheetHeader, SheetTitle } from "../sheet/sheet-parts.tsx";
import { Sheet, SheetContent, SheetTrigger } from "../sheet/sheet.tsx";

export type SiteHeaderSheetMenuProps = {
  /** Accessible name of the menu button; also the sheet's title. */
  label: string;
  /** The navigation links. */
  children: ReactNode;
};

/** Opt-in SiteHeader menu in a Radix sheet (focus trap, client JavaScript): pass it as `menu`. */
export function SiteHeaderSheetMenu({ label, children }: SiteHeaderSheetMenuProps): ReactElement {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" aria-label={label} className="@expanded/header:hidden">
          <ContextGlyph name="menu" className="size-5">
            {menuGlyph}
          </ContextGlyph>
        </Button>
      </SheetTrigger>
      <SheetContent side="start">
        <SheetHeader>
          <SheetTitle>{label}</SheetTitle>
        </SheetHeader>
        <nav data-slot="site-header-menu" className="flex flex-col gap-4 px-4 text-base *:hit-area">
          {children}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
