/** Whole dollars with a fixed locale, so screenshots do not depend on the machine. */
export const usd = (amount: number): string => `$${amount.toLocaleString("en-US")}`;

/** The clock of every demo block: relative times count from it, so the page does not change with the day. */
export const NOW = "2026-12-12T09:00:00Z";
