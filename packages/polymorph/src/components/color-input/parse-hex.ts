const HEX = /^#?(?<digits>[\da-f]{3}|[\da-f]{6})$/iu;
const SHORT = /^(?<r>.)(?<g>.)(?<b>.)$/u;

/** `#rrggbb` (lowercase) for a 3 or 6 digit hex colour, `#` optional; null for anything else. */
export function parseHex(text: string): string | null {
  const digits = HEX.exec(text)?.groups?.["digits"];
  if (digits === undefined) {
    return null;
  }
  return `#${digits.replace(SHORT, "$<r>$<r>$<g>$<g>$<b>$<b>").toLowerCase()}`;
}
