import { DataGrid, createDataGridColumns } from "@soraui/react/data-grid";
import { Badge } from "@soraui/react";

type Order = {
  id: string;
  customer: string;
  status: "Paid" | "Open";
  total: number;
};
const orders: Order[] = Array.from({ length: 23 }, (_, i) => ({
  id: `ORD-${100 + i}`,
  customer: ["Rina", "Budi", "Sari", "Dewi"][i % 4]!,
  status: i % 3 ? "Paid" : "Open",
  total: 45000 + ((i * 17000) % 160000),
}));
const column = createDataGridColumns<Order>();
const columns = column.columns([
  column.accessor("id", { header: "Order" }),
  column.accessor("customer", { header: "Customer" }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <Badge variant={getValue() === "Paid" ? "secondary" : "outline"}>
        {getValue()}
      </Badge>
    ),
  }),
  column.accessor("total", {
    header: "Total",
    cell: ({ getValue }) => `Rp ${getValue().toLocaleString("id-ID")}`,
  }),
]);

export default function DataGridBasicExample() {
  return (
    <DataGrid
      data={orders}
      columns={columns}
      pageSize={5}
      filterColumn="customer"
      filterPlaceholder="Filter customers..."
    />
  );
}
