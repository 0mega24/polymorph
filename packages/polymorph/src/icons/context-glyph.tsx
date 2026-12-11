"use client";

import { useContext } from "react";
import type { ReactElement } from "react";

import { IconContext } from "./context.ts";
import { Glyph } from "./glyph.tsx";
import type { GlyphProps } from "./glyph.tsx";

/** A Glyph for client parts: a provider's icon set wins; outside a provider, Glyph uses the app-wide set. */
export function ContextGlyph(props: Omit<GlyphProps, "icons">): ReactElement {
  return <Glyph {...props} icons={useContext(IconContext)} />;
}
