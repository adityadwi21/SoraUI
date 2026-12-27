import {
  DirectionProvider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@soraui/react";

export default function TableRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>الفاتورة</TableHead>
            <TableHead>الحالة</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV-001</TableCell>
            <TableCell>مدفوعة</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>INV-002</TableCell>
            <TableCell>معلقة</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </DirectionProvider>
  );
}
