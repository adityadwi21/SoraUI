import { MoreHorizontal } from "lucide-react";
import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@soraui/react";

export default function TableActionsExample() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Stock</TableHead>
          <TableHead style={{ textAlign: "end" }}>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {["Morning blend", "House espresso"].map((product, index) => (
          <TableRow key={product}>
            <TableCell>{product}</TableCell>
            <TableCell>{(index + 1) * 12}</TableCell>
            <TableCell style={{ textAlign: "end" }}>
              <Dropdown>
                <DropdownTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Actions for ${product}`}
                  >
                    <MoreHorizontal size={16} />
                  </Button>
                </DropdownTrigger>
                <DropdownContent align="end">
                  <DropdownItem>Edit</DropdownItem>
                  <DropdownItem>Duplicate</DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem destructive>Delete</DropdownItem>
                </DropdownContent>
              </Dropdown>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
