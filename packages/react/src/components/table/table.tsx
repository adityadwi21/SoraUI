import { forwardRef } from "react";
import { createPart, cx } from "../../utils/part";
import type {
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
} from "./table.types";

/** The table scrolls inside its own box when it is wider than the page. */
export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ className, ...props }, ref) => (
    <div className="sora-table-container">
      <table ref={ref} className={cx("sora-table", className)} {...props} />
    </div>
  ),
);
Table.displayName = "Table";

export const TableHeader = createPart<
  TableHeaderProps,
  HTMLTableSectionElement
>("TableHeader", "thead", "sora-table__header");
export const TableBody = createPart<TableBodyProps, HTMLTableSectionElement>(
  "TableBody",
  "tbody",
  "sora-table__body",
);
export const TableFooter = createPart<
  TableFooterProps,
  HTMLTableSectionElement
>("TableFooter", "tfoot", "sora-table__footer");
export const TableRow = createPart<TableRowProps, HTMLTableRowElement>(
  "TableRow",
  "tr",
  "sora-table__row",
  { selected: false },
);
export const TableHead = createPart<TableHeadProps, HTMLTableCellElement>(
  "TableHead",
  "th",
  "sora-table__head",
  {},
  { scope: "col" },
);
export const TableCell = createPart<TableCellProps, HTMLTableCellElement>(
  "TableCell",
  "td",
  "sora-table__cell",
);
export const TableCaption = createPart<
  TableCaptionProps,
  HTMLTableCaptionElement
>("TableCaption", "caption", "sora-table__caption");
