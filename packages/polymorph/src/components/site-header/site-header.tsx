"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";

import { menuGlyph } from "../../icons/builtin/menu.tsx";
import { ContextGlyph } from "../../icons/context-glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";
import { Button } from "../button/button.tsx";
import { SheetHeader, SheetTitle } from "../sheet/sheet-parts.tsx";
import { Sheet, SheetContent, SheetTrigger } from "../sheet/sheet.tsx";

export type SiteHeaderProps = Omit<ComponentProps<"header">, "children"> & {
  brand: ReactNode;
  /** Navigation links. Inline when the header itself is at least `expanded` wide (a container query); in a menu sheet below. */
  nav?: ReactNode;
  /** Buttons at the end of the bar (sign in, search, …). */
  actions?: ReactNode;
  /** Accessible name of the menu button; also the sheet's title. */
  menuLabel: string;
  /** Limit the bar to the preset's wrap width, like `Container`. */
  contained?: boolean;
};

export function SiteHeader(ownProps: SiteHeaderProps): ReactElement {
  const {
    className,
    brand,
    nav,
    actions,
    menuLabel,
    contained = false,
    ...props
  } = useDefaults("SiteHeader", ownProps);
  return (
    <header data-slot="site-header" className={cn("@container/header border-b", className)} {...props}>
      <div
        data-slot="site-header-bar"
        className={cn(
          "flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 medium:px-6",
          contained && "mx-auto max-w-(--pm-wrap-width,75rem) px-[clamp(1.125rem,5cqi,3.5rem)]",
        )}
      >
        <div
          data-slot="site-header-brand"
          className="flex min-w-0 items-center gap-2 heading-type text-lg leading-none"
        >
          {brand}
        </div>
        {nav === undefined ? null : (
          <nav
            data-slot="site-header-nav"
            className="hidden items-center gap-6 text-sm *:hit-area @expanded/header:flex"
          >
            {nav}
          </nav>
        )}
        <div data-slot="site-header-actions" className="ms-auto flex items-center gap-2">
          {actions}
        </div>
        {nav === undefined ? null : (
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" aria-label={menuLabel} className="@expanded/header:hidden">
                <ContextGlyph name="menu" className="size-5">
                  {menuGlyph}
                </ContextGlyph>
              </Button>
            </SheetTrigger>
            <SheetContent side="start">
              <SheetHeader>
                <SheetTitle>{menuLabel}</SheetTitle>
              </SheetHeader>
              <nav data-slot="site-header-menu" className="flex flex-col gap-4 px-4 text-base *:hit-area">
                {nav}
              </nav>
            </SheetContent>
          </Sheet>
        )}
      </div>
    </header>
  );
}
