import { DataTable } from "@soraui/react";

export default function DataTablePaginationExample() {
  return (
    <DataTable
      style={{ width: "100%" }}
      pageSize={4}
      searchPlaceholder="Find an order"
      columns={[
        { accessorKey: "order", header: "Order", sortable: true },
        { accessorKey: "items", header: "Items", sortable: true },
      ]}
      data={Array.from({ length: 11 }, (_, index) => ({
        order: `#${1040 + index}`,
        items: (index % 4) + 1,
      }))}
    />
  );
}
