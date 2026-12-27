import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@soraui/react";

export default function TableFooterExample() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Item</TableHead>
          <TableHead style={{ textAlign: "end" }}>Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Morning blend</TableCell>
          <TableCell style={{ textAlign: "end" }}>Rp 85.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Paper filters</TableCell>
          <TableCell style={{ textAlign: "end" }}>Rp 30.000</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell style={{ textAlign: "end" }}>Rp 115.000</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
