import { Badge, DataTable } from "@soraui/react";

export default function DataTableCells() {
  const invoices = [
    { id: "INV-041", customer: "Toko Sari", status: "Paid", total: 1250000 },
    { id: "INV-042", customer: "Warung Dewi", status: "Unpaid", total: 480000 },
    { id: "INV-043", customer: "Kedai Pagi", status: "Paid", total: 3175000 },
  ];
  const rupiah = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });

  return (
    <DataTable
      style={{ width: "100%" }}
      caption="Invoices"
      searchable={false}
      data={invoices}
      columns={[
        { accessorKey: "id", header: "Invoice" },
        { accessorKey: "customer", header: "Customer", sortable: true },
        {
          accessorKey: "status",
          header: "Status",
          cell: (row) => (
            <Badge variant={row.status === "Paid" ? "secondary" : "outline"}>
              {row.status}
            </Badge>
          ),
        },
        {
          accessorKey: "total",
          header: "Total",
          sortable: true,
          cell: (row) => rupiah.format(row.total),
        },
      ]}
    />
  );
}
