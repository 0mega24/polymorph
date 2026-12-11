import type { CSSProperties, ReactElement } from "react";

// Demo content: geometric placeholders and the lamp drawing. They only read Polymorph colour tokens.
const INK = "var(--foreground)";
const ACCENT = "var(--brand, var(--primary))";
const SURFACE = "var(--card)";

export type ArtVariant = "v1" | "v2" | "v3" | "v4" | "v5" | "v6";
type ArtShape = "default" | "sq" | "wide" | "tall";

const RATIO: Record<ArtShape, string> = { default: "4 / 3", sq: "1", wide: "21 / 9", tall: "3 / 4" };

const BACKGROUND: Record<ArtVariant, CSSProperties["background"]> = {
  v1: `color-mix(in oklch, ${ACCENT} 22%, ${SURFACE})`,
  v2: `repeating-linear-gradient(90deg, color-mix(in oklch, ${INK} 75%, transparent) 0 2px, transparent 2px 22px), ${SURFACE}`,
  v3: `radial-gradient(circle, color-mix(in oklch, ${INK} 55%, transparent) 1.4px, transparent 2px) 0 0 / 16px 16px, ${SURFACE}`,
  v4: INK,
  v5: `linear-gradient(160deg, ${ACCENT} 0 46%, ${SURFACE} 46%)`,
  v6: `repeating-linear-gradient(0deg, ${ACCENT} 0 9px, transparent 9px 26px), ${SURFACE}`,
};

const MARKS: Record<ArtVariant, readonly { className: string; style: CSSProperties }[]> = {
  v1: [
    {
      className: "rounded-full",
      style: { width: "44%", aspectRatio: "1", left: "12%", top: "14%", background: ACCENT },
    },
    { className: "", style: { left: 0, right: 0, bottom: "18%", height: "9%", background: INK } },
  ],
  v2: [{ className: "", style: { left: "38%", top: "18%", width: "34%", height: "64%", background: ACCENT } }],
  v3: [
    {
      className: "rounded-full",
      style: { width: "72%", aspectRatio: "1", right: "-16%", bottom: "-34%", background: ACCENT },
    },
  ],
  v4: [
    {
      className: "rounded-full",
      style: {
        width: "130%",
        aspectRatio: "1",
        left: "-15%",
        top: "40%",
        border: `clamp(10px, 2.2cqi, 26px) solid ${ACCENT}`,
      },
    },
  ],
  v5: [
    {
      className: "rounded-marker",
      style: { left: "10%", bottom: "12%", width: "28%", aspectRatio: "1", background: INK },
    },
  ],
  v6: [
    {
      className: "rounded-full",
      style: { width: "34%", aspectRatio: "1", left: "50%", top: "50%", translate: "-50% -50%", background: INK },
    },
  ],
};

type ArtProps = { readonly v: ArtVariant; readonly shape?: ArtShape; readonly className?: string };

/** A geometric placeholder picture drawn from the current palette. */
export function Art({ v, shape = "default", className = "" }: ArtProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`relative isolate block w-full overflow-hidden rounded-lg ${className}`}
      style={{ aspectRatio: RATIO[shape], background: BACKGROUND[v] }}
    >
      {MARKS[v].map((mark, index) => (
        <span key={index} className={`absolute ${mark.className}`} style={mark.style} />
      ))}
    </span>
  );
}

/** The Arc 2 desk lamp, drawn from the palette. */
export function Lamp(): ReactElement {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Arc 2 desk lamp" className="block size-full max-w-full">
      <circle cx="300" cy="290" r="96" fill={`color-mix(in oklch, ${ACCENT} 20%, transparent)`} />
      <rect x="96" y="336" width="148" height="18" rx="4" fill={INK} />
      <path
        d="M170 338 L170 196 L282 120"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g transform="translate(288 124) rotate(30)">
        <path d="M-26 -12 L26 -12 L46 40 L-46 40 Z" fill={ACCENT} />
      </g>
      <circle cx="170" cy="196" r="10" fill={SURFACE} stroke={INK} strokeWidth="4" />
    </svg>
  );
}
