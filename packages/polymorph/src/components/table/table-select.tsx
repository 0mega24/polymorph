import type { ReactElement } from "react";

import { getDefaults } from "../../provider/component-defaults.ts";
import { Checkbox } from "../checkbox/checkbox.tsx";
import type { CheckboxProps } from "../checkbox/checkbox.tsx";
import { TableCell, TableHead } from "./table.tsx";

export type TableSelectCellProps = CheckboxProps & {
  /** A header cell (`th`), for the "select all" checkbox. */
  head?: boolean;
};

/**
 * A cell with a row checkbox. Pass `aria-label` (e.g. "Select Ada"). The app keeps the selection and sets
 * `data-state="selected"` on the row.
 */
export function TableSelectCell(ownProps: TableSelectCellProps): ReactElement {
  const { head = false, ...props } = getDefaults("TableSelectCell", ownProps);
  const Cell = head ? TableHead : TableCell;
  return (
    <Cell data-slot="table-select-cell" className="w-px">
      <Checkbox {...props} />
    </Cell>
  );
}
