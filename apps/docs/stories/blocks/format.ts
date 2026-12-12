/** Whole dollars with a fixed locale, so screenshots do not depend on the machine. */
export const usd = (amount: number): string => `$${amount.toLocaleString("en-US")}`;
