import type { HTMLAttributes, ReactNode } from "react";
import type { ColumnDef, RowData } from "@tanstack/react-table";
import type { dataGridFeatures } from "./data-grid.features";

export type DataGridFeatures = typeof dataGridFeatures;
/** A TanStack Table column. Its `header` is also its name in the column menu. */
export type DataGridColumn<Row extends RowData> = ColumnDef<
  DataGridFeatures,
  Row,
  any
>;

export interface DataGridProps<
  Row extends RowData,
> extends HTMLAttributes<HTMLDivElement> {
  /** Keep the array itself between renders, for example in state. */
  data: Row[];
  columns: DataGridColumn<Row>[];
  /** Describes the table to screen readers and shows below it. */
  caption?: ReactNode | undefined;
  /** The id of the column that the text field above the table filters. */
  filterColumn?: string | undefined;
  filterPlaceholder?: string | undefined;
  /** Shows a menu that hides and shows columns. */
  columnMenu?: boolean | undefined;
  /** Shows a checkbox on every row. */
  selectable?: boolean | undefined;
  onSelectionChange?: ((rows: Row[]) => void) | undefined;
  /** Keeps the selection with its row when `data` changes. */
  getRowId?: ((row: Row, index: number) => string) | undefined;
  pageSize?: number | undefined;
  emptyText?: ReactNode | undefined;
}
