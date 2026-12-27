import { useState, useMemo, type ChangeEvent, type KeyboardEvent } from "react";
import { ArrowUp, ArrowDown, ArrowUpDown } from "../../utils/icons";
import type { DataTableProps, DataTableColumn } from "./data-table.types";

type SortDirection = "asc" | "desc" | null;

function cx(...c: (string | undefined | false | null)[]): string {
  return c.filter(Boolean).join(" ");
}

export function DataTable<T extends Record<string, any>>({
  data = [],
  columns = [],
  pageSize: pageSizeProp = 10,
  searchable = true,
  searchPlaceholder = "Filter records...",
  selectable = false,
  getRowId,
  onSelectionChange,
  emptyText = "No records found.",
  caption,
  className,
  ...props
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = Math.max(1, pageSizeProp);

  // Selection follows the row itself (its id, or the object when no getRowId
  // is given), so it survives paging, sorting and filtering.
  const [selectedKeys, setSelectedKeys] = useState<Set<unknown>>(new Set());
  const rowIndex = useMemo(
    () => new Map(data.map((row, index) => [row, index] as const)),
    [data],
  );
  const keyOf = (row: T): unknown =>
    getRowId ? getRowId(row, rowIndex.get(row) ?? -1) : row;

  // 1. Filter
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();
    return data.filter((row) =>
      Object.values(row).some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [data, searchQuery]);

  // 2. Sort
  const sortedData = useMemo(() => {
    if (!sortColumn || !sortDirection) return filteredData;
    return [...filteredData].sort((a, b) => {
      const valA = a[sortColumn];
      const valB = b[sortColumn];
      if (valA == null) return 1;
      if (valB == null) return -1;
      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortColumn, sortDirection]);

  // 3. Paginate
  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  // The stored page can be past the end after the data shrinks
  const page = Math.min(currentPage, totalPages);
  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  const handleSort = (colKey: keyof T | undefined) => {
    if (!colKey) return;
    if (sortColumn !== colKey) {
      setSortColumn(colKey);
      setSortDirection("asc");
    } else if (sortDirection === "asc") {
      setSortDirection("desc");
    } else {
      setSortColumn(null);
      setSortDirection(null);
    }
  };

  const updateSelection = (next: Set<unknown>) => {
    setSelectedKeys(next);
    onSelectionChange?.(data.filter((row) => next.has(keyOf(row))));
  };

  const handleSelectAll = (e: ChangeEvent<HTMLInputElement>) => {
    const next = new Set(selectedKeys);
    paginatedData.forEach((row) => {
      if (e.target.checked) next.add(keyOf(row));
      else next.delete(keyOf(row));
    });
    updateSelection(next);
  };

  const handleSelectRow = (row: T) => {
    const key = keyOf(row);
    const next = new Set(selectedKeys);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    updateSelection(next);
  };

  return (
    <div className={cx("sora-data-table", className)} {...props}>
      {searchable && (
        <div className="sora-data-table__toolbar">
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="sora-data-table__search"
            aria-label="Filter records"
          />
        </div>
      )}

      <div className="sora-data-table__wrapper">
        <table className="sora-data-table__table">
          {caption && (
            <caption className="sora-data-table__caption">{caption}</caption>
          )}
          <thead className="sora-data-table__thead">
            <tr>
              {selectable && (
                <th className="sora-data-table__th sora-data-table__th--checkbox">
                  <input
                    type="checkbox"
                    aria-label="Select all rows on page"
                    checked={
                      paginatedData.length > 0 &&
                      paginatedData.every((row) => selectedKeys.has(keyOf(row)))
                    }
                    onChange={handleSelectAll}
                  />
                </th>
              )}
              {columns.map((col, idx) => {
                const isSorted = sortColumn === col.accessorKey;
                const ariaSort = !col.sortable
                  ? undefined
                  : isSorted
                    ? sortDirection === "asc"
                      ? "ascending"
                      : "descending"
                    : "none";

                return (
                  <th
                    key={col.id || idx}
                    aria-sort={ariaSort}
                    className={cx(
                      "sora-data-table__th",
                      col.sortable && "sora-data-table__th--sortable",
                    )}
                    tabIndex={col.sortable ? 0 : undefined}
                    onClick={() => col.sortable && handleSort(col.accessorKey)}
                    onKeyDown={(e: KeyboardEvent<HTMLTableCellElement>) => {
                      if (!col.sortable || e.target !== e.currentTarget) return;
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSort(col.accessorKey);
                      }
                    }}
                  >
                    <div className="sora-data-table__th-content">
                      <span>{col.header}</span>
                      {col.sortable && (
                        <span
                          className="sora-data-table__sort-icon"
                          aria-hidden="true"
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                          }}
                        >
                          {isSorted ? (
                            sortDirection === "asc" ? (
                              <ArrowUp size={12} />
                            ) : (
                              <ArrowDown size={12} />
                            )
                          ) : (
                            <ArrowUpDown size={12} />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="sora-data-table__tbody">
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  className="sora-data-table__empty"
                >
                  {emptyText}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIdx) => {
                const isSelected = selectedKeys.has(keyOf(row));
                const rowKey = getRowId
                  ? getRowId(row, rowIndex.get(row) ?? rowIdx)
                  : rowIdx;
                return (
                  <tr
                    key={rowKey}
                    className={cx(
                      "sora-data-table__tr",
                      isSelected && "sora-data-table__tr--selected",
                    )}
                  >
                    {selectable && (
                      <td className="sora-data-table__td sora-data-table__td--checkbox">
                        <input
                          type="checkbox"
                          aria-label={`Select row ${rowIdx + 1}`}
                          checked={isSelected}
                          onChange={() => handleSelectRow(row)}
                        />
                      </td>
                    )}
                    {columns.map((col, colIdx) => (
                      <td
                        key={col.id || colIdx}
                        className="sora-data-table__td"
                      >
                        {col.cell
                          ? col.cell(row, rowIdx)
                          : col.accessorKey
                            ? String(row[col.accessorKey] ?? "")
                            : null}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="sora-data-table__pagination">
          <span className="sora-data-table__page-info">
            Page {page} of {totalPages} ({sortedData.length} records)
          </span>
          <div className="sora-data-table__pagination-buttons">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setCurrentPage(Math.max(1, page - 1))}
              className="sora-data-table__page-btn"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page === totalPages}
              onClick={() => setCurrentPage(Math.min(totalPages, page + 1))}
              className="sora-data-table__page-btn"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export type { DataTableProps, DataTableColumn };
