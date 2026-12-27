import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronDown,
} from "../../utils/icons";
import {
  createColumnHelper,
  useTable,
  type ColumnFiltersState,
  type RowData,
  type RowSelectionState,
} from "@tanstack/react-table";
import { Button } from "../button/button";
import { Checkbox } from "../checkbox/checkbox";
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownTrigger,
} from "../dropdown/dropdown";
import { Input } from "../input/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table";
import { cx } from "../../utils/part";
import { dataGridFeatures } from "./data-grid.features";
import type { DataGridFeatures, DataGridProps } from "./data-grid.types";

/** `accessor` and `display` build typed columns; `columns` groups them. */
export function createDataGridColumns<Row extends RowData>() {
  return createColumnHelper<DataGridFeatures, Row>();
}

const SORT_ICONS = { asc: ArrowUp, desc: ArrowDown, none: ArrowUpDown };

/**
 * A table with sorting, a filter, hidden columns, selection and pages, built
 * on TanStack Table. For simple lists, DataTable needs no extra package.
 */
export function DataGrid<Row extends RowData>({
  data,
  columns,
  caption,
  filterColumn,
  filterPlaceholder = "Filter...",
  columnMenu = true,
  selectable = false,
  onSelectionChange,
  getRowId,
  pageSize = 10,
  emptyText = "No results.",
  className,
  ...props
}: DataGridProps<Row>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const table = useTable({
    features: dataGridFeatures,
    data,
    columns,
    ...(getRowId && { getRowId }),
    initialState: { pagination: { pageIndex: 0, pageSize } },
    state: { columnFilters, rowSelection },
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
  });

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) isFirstRender.current = false;
    else
      onSelectionChange?.(
        table.getSelectedRowModel().rows.map((row) => row.original),
      );
    // Runs when the selection changes, not when the callback does
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSelection]);

  const rows = table.getRowModel().rows;
  const total = table.getFilteredRowModel().rows.length;
  const filter = filterColumn ? table.getColumn(filterColumn) : undefined;
  const hideable = table.getAllLeafColumns().filter((c) => c.getCanHide());

  return (
    <div className={cx("sora-data-grid", className)} {...props}>
      {(filter || columnMenu) && (
        <div className="sora-data-grid__toolbar">
          {filter && (
            <Input
              aria-label={filterPlaceholder}
              placeholder={filterPlaceholder}
              value={(filter.getFilterValue() as string | undefined) ?? ""}
              onChange={(e) => filter.setFilterValue(e.target.value)}
              className="sora-data-grid__filter"
            />
          )}
          {columnMenu && (
            <Dropdown>
              <DropdownTrigger asChild>
                <Button variant="outline" className="sora-data-grid__columns">
                  Columns <ChevronDown size={16} aria-hidden="true" />
                </Button>
              </DropdownTrigger>
              <DropdownContent align="end">
                {hideable.map((column) => (
                  <DropdownCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(visible) =>
                      column.toggleVisibility(visible)
                    }
                  >
                    {typeof column.columnDef.header === "string"
                      ? column.columnDef.header
                      : column.id}
                  </DropdownCheckboxItem>
                ))}
              </DropdownContent>
            </Dropdown>
          )}
        </div>
      )}

      <div className="sora-data-grid__table">
        <Table>
          {caption && <TableCaption>{caption}</TableCaption>}
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {selectable && (
                  <TableHead className="sora-data-grid__select">
                    <Checkbox
                      aria-label="Select all rows on this page"
                      checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                      }
                      onCheckedChange={(checked) =>
                        table.toggleAllPageRowsSelected(!!checked)
                      }
                    />
                  </TableHead>
                )}
                {group.headers.map((header) => {
                  if (header.isPlaceholder)
                    return <TableHead key={header.id} />;
                  const content = <table.FlexRender header={header} />;
                  if (!header.column.getCanSort())
                    return <TableHead key={header.id}>{content}</TableHead>;
                  const sorted = header.column.getIsSorted() || "none";
                  const Icon = SORT_ICONS[sorted];
                  return (
                    <TableHead
                      key={header.id}
                      aria-sort={
                        sorted === "none"
                          ? "none"
                          : sorted === "asc"
                            ? "ascending"
                            : "descending"
                      }
                    >
                      <button
                        type="button"
                        className="sora-data-grid__sort"
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {content}
                        <Icon size={14} aria-hidden="true" />
                      </button>
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={row.id} selected={row.getIsSelected()}>
                {selectable && (
                  <TableCell className="sora-data-grid__select">
                    <Checkbox
                      aria-label={`Select row ${index + 1}`}
                      checked={row.getIsSelected()}
                      onCheckedChange={(checked) =>
                        row.toggleSelected(!!checked)
                      }
                    />
                  </TableCell>
                )}
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="sora-data-grid__empty"
                >
                  {emptyText}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="sora-data-grid__footer">
        <span role="status">
          {selectable
            ? `${table.getFilteredSelectedRowModel().rows.length} of ${total} rows selected`
            : `${total} rows`}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
export type * from "./data-grid.types";
