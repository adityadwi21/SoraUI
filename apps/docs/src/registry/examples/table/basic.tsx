import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@soraui/react";

const invoices = [
  ["INV-001", "Paid", "Card", "Rp 250.000"],
  ["INV-002", "Pending", "Bank transfer", "Rp 150.000"],
  ["INV-003", "Unpaid", "Cash", "Rp 350.000"],
];

export default function TableBasicExample() {
  return (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead style={{ textAlign: "end" }}>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map(([id, status, method, amount]) => (
          <TableRow key={id}>
            <TableCell style={{ fontWeight: 500 }}>{id}</TableCell>
            <TableCell>{status}</TableCell>
            <TableCell>{method}</TableCell>
            <TableCell style={{ textAlign: "end" }}>{amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
