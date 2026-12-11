import { useId } from "react";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { menuGlyph } from "../../icons/builtin/menu.tsx";
import { Glyph } from "../../icons/glyph.tsx";
import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";
import { Button } from "../button/button.tsx";

export type SiteHeaderProps = Omit<ComponentProps<"header">, "children"> & {
  brand: ReactNode;
  /**
   * Navigation links. Inline when the header itself is at least `expanded` wide (a container query); below that, the
   * menu button shows the same nav as a popover panel (native HTML, no client JavaScript).
   */
  nav?: ReactNode;
  /** Buttons at the end of the bar (sign in, search, …). */
  actions?: ReactNode;
  /** Accessible name of the built-in menu button. */
  menuLabel: string;
  /** Replaces the built-in menu, e.g. `<SiteHeaderSheetMenu>` (a client part); the inline nav stays. */
  menu?: ReactNode;
  /** Limit the bar to the preset's wrap width, like `Container`. */
  contained?: boolean;
};

// Small screens: a panel from the start edge while the popover is open (the UA hides it when closed). `end-auto`:
// the top layer resolves an over-constrained inset in the viewport's direction, not the page's. From `expanded` up:
// the same element inline in the bar, so every popover UA style is reset.
const POPOVER_NAV = [
  "inset-y-0 start-0 end-auto m-0 h-full max-h-none w-3/4 max-w-sm flex-col gap-4 overflow-y-auto overscroll-contain",
  "border-0 border-e bg-background p-6 text-base text-foreground shadow-lg open:flex backdrop:bg-background/80",
  "@expanded/header:static @expanded/header:flex @expanded/header:h-auto @expanded/header:w-auto",
  "@expanded/header:max-w-none @expanded/header:flex-row @expanded/header:items-center @expanded/header:gap-6",
  "@expanded/header:overflow-visible @expanded/header:border-0 @expanded/header:bg-transparent @expanded/header:p-0",
  "@expanded/header:text-sm @expanded/header:text-inherit @expanded/header:shadow-none",
];

/** Server-safe. Without `menu`, the nav renders once: inline on wide headers, a popover on narrow ones. */
export function SiteHeader(ownProps: SiteHeaderProps): ReactElement {
  const {
    className,
    brand,
    nav,
    actions,
    menuLabel,
    menu,
    contained = false,
    ...props
  } = getDefaults("SiteHeader", ownProps);
  const navId = useId();
  const builtinMenu = nav !== undefined && menu === undefined;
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
            id={navId}
            data-slot="site-header-nav"
            popover={builtinMenu ? "auto" : undefined}
            className={cn(
              "*:hit-area",
              builtinMenu ? POPOVER_NAV : "hidden items-center gap-6 text-sm @expanded/header:flex",
            )}
          >
            {nav}
          </nav>
        )}
        <div data-slot="site-header-actions" className="ms-auto flex items-center gap-2">
          {actions}
        </div>
        {builtinMenu ? (
          <Button variant="ghost" popoverTarget={navId} aria-label={menuLabel} className="@expanded/header:hidden">
            <Glyph name="menu" className="size-5">
              {menuGlyph}
            </Glyph>
          </Button>
        ) : (
          menu
        )}
      </div>
    </header>
  );
}
