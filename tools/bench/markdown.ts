// Small helpers for the markdown report: number formats and tables.

export type Timed = { medianMs: number; p25Ms: number; p75Ms: number; samples: number };

export const ms = (value: number): string => value.toFixed(3);
export const gap = (a: number, b: number): string => (b === 0 ? "n/a" : (a / b).toFixed(1));
export const spread = (row: Timed): string => `${ms(row.p25Ms)}-${ms(row.p75Ms)}`;

const line = (cells: (string | number)[]): string => `| ${cells.join(" | ")} |`;

export function table(headers: string[], rows: (string | number)[][]): string {
  return [line(headers), line(headers.map(() => "---")), ...rows.map((cells) => line(cells))].join("\n");
}
