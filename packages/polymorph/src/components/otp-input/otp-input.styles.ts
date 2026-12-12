// Each character sits in a 2ch cell: 1ch glyph + 1ch letter spacing. A cell box is 1.5ch wide, so a 0.25ch start
// inset centres the glyph in it. The max width (border-box: 0.75rem padding each side, 1px borders) leaves 1ch after
// the last cell for the caret, so a full code never scrolls and the cells stay under their characters.
export const cells = [
  "w-full max-w-[calc(var(--otp-length)*2ch+1.25ch+1.5rem+2px)] font-mono text-lg pointer-fine:text-lg tracking-[1ch] tabular-nums",
  "ps-[calc(0.75rem+0.25ch)] bg-no-repeat [background-position:0.75rem_0]",
  "[background-size:calc(var(--otp-length)*2ch)_100%]",
  "[background-image:repeating-linear-gradient(90deg,var(--color-muted)_0_1.5ch,transparent_1.5ch_2ch)]",
].join(" ");
