import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn.ts";
import { getDefaults } from "../../provider/component-defaults.ts";

/** Long-form text: readable measure, relaxed leading, and vertical rhythm between blocks. */
export function Prose(ownProps: ComponentProps<"div">): ReactElement {
  const { className, ...props } = getDefaults("Prose", ownProps);
  return (
    <div
      data-slot="prose"
      className={cn(
        "relative max-w-[68ch] text-base leading-relaxed text-pretty [&>*+*]:mt-4",
        // Headings inside the text: h2 steps down from the section size and follows the preset's h2 scale.
        "[&>h2]:mt-[1.8em] [&>h2]:text-[calc(var(--pm-h2-scale,1)*clamp(1.5rem,2.5cqi,2.125rem))]",
        className,
      )}
      {...props}
    />
  );
}

/** An aside inside Prose. Inline by default; a shape's structural rules can move it into the margin. */
export function Sidenote(ownProps: ComponentProps<"aside">): ReactElement {
  const { className, ...props } = getDefaults("Sidenote", ownProps);
  return (
    <aside
      data-slot="sidenote"
      className={cn(
        "my-[0.7em] border-s-2 border-primary ps-3 text-[0.84rem] leading-[1.45] font-normal tracking-normal text-muted-foreground normal-case not-italic",
        className,
      )}
      {...props}
    />
  );
}

// `cite` is also a native blockquote attribute (a URL string); here it is the visible credit, so the native one is omitted.
export type PullQuoteProps = Omit<ComponentProps<"blockquote">, "cite"> & {
  /** Who said it; shown under the quote. Any node, such as an avatar and a name. */
  cite?: ReactNode;
};

export function PullQuote(ownProps: PullQuoteProps): ReactElement {
  const { className, cite, children, ...props } = getDefaults("PullQuote", ownProps);
  return (
    <blockquote
      data-slot="pull-quote"
      className={cn(
        "my-[1.4em] border-s-[3px] border-primary ps-5 heading-type text-[clamp(1.375rem,2.4cqi,2rem)] leading-[1.22] text-balance",
        className,
      )}
      {...props}
    >
      {children}
      {cite === undefined ? null : (
        <footer
          data-slot="pull-quote-cite"
          className="mt-2 font-sans text-sm font-normal tracking-normal text-muted-foreground normal-case not-italic"
        >
          {cite}
        </footer>
      )}
    </blockquote>
  );
}
