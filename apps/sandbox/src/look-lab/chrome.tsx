import { Button } from "@omega24/polymorph";
import { Container, Eyebrow, SectionRail, SiteFooter, SiteHeader, TileGrid } from "@omega24/polymorph/site";
import type { ComponentProps, ReactElement, ReactNode } from "react";

// The pieces every demo page repeats, composed from Polymorph components. No arbitrary classes, no token styles.

type NavProps = {
  readonly brand: string;
  readonly links: readonly string[];
  readonly current?: string;
  readonly action: ReactNode;
};

/** Brand mark, links and one action in a SiteHeader limited to the content column. */
export function Nav({ brand, links, current, action }: NavProps): ReactElement {
  return (
    <SiteHeader
      contained
      menuLabel="Menu"
      brand={
        <a href="#" className="flex items-center gap-2.5">
          <span className="size-4.5 flex-none rounded-marker bg-brand" />
          {brand}
        </a>
      }
      nav={links.map((link) => (
        <a
          key={link}
          href="#"
          aria-current={link === current ? "page" : undefined}
          className="text-muted-foreground current:text-foreground current:underline current:decoration-brand current:decoration-2 current:underline-offset-6"
        >
          {link}
        </a>
      ))}
      actions={action}
    />
  );
}

export function Foot({
  children,
  links,
}: {
  readonly children: ReactNode;
  readonly links: readonly string[];
}): ReactElement {
  return (
    <Container>
      <SiteFooter className="px-0 pt-8 pb-10 medium:px-0">
        <span className="flex-1">{children}</span>
        {links.map((link) => (
          <a key={link} href="#">
            {link}
          </a>
        ))}
      </SiteFooter>
    </Container>
  );
}

/** A section's label column (the Swiss rail, or stacked above) and its content, in the content column. */
export function Rail({ label, children }: { readonly label: ReactNode; readonly children: ReactNode }): ReactElement {
  return (
    <Container>
      <SectionRail label={<Eyebrow>{label}</Eyebrow>}>{children}</SectionRail>
    </Container>
  );
}

/** Tiles in 2, 3 or 4 columns when the page is wide, fewer when it is not. */
export function Cards({
  cols,
  children,
  className,
}: {
  readonly cols: 2 | 3 | 4;
  readonly children: ReactNode;
  readonly className?: string;
}): ReactElement {
  return (
    <TileGrid columns={cols} className={className}>
      {children}
    </TileGrid>
  );
}

export function LinkButton({ href = "#", ...props }: ComponentProps<typeof Button> & { href?: string }): ReactElement {
  return (
    <Button asChild {...props}>
      <a href={href}>{props.children}</a>
    </Button>
  );
}

/** The lead paragraph under a page title. */
export const LEAD = "max-w-prose text-lg text-muted-foreground @expanded/section:text-xl";
export const SMALL = "text-sm text-muted-foreground";

// Two-column page layouts on a 12-column grid that switches on the section's width, not the screen's.
export const SPLIT = "grid gap-10 @expanded/section:grid-cols-12 @expanded/section:gap-x-16";
export const COL_7 = "@expanded/section:col-span-7";
export const COL_5 = "@expanded/section:col-span-5";
export const COL_6 = "@expanded/section:col-span-6";
export const SIDE_LINK =
  "py-1.5 text-muted-foreground current:border-s-2 current:border-primary current:ps-2.5 current:font-semibold current:text-foreground";
