import { MoreHorizontal } from "lucide-react";
import { DataGrid, createDataGridColumns } from "@soraui/react/data-grid";
import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@soraui/react";

const members = [
  { name: "Rina Wulandari", role: "Owner" },
  { name: "Budi Santoso", role: "Barista" },
];
const column = createDataGridColumns<(typeof members)[number]>();
const columns = column.columns([
  column.accessor("name", { header: "Name" }),
  column.accessor("role", { header: "Role" }),
  column.display({
    id: "actions",
    header: "Actions",
    enableHiding: false,
    cell: ({ row }) => (
      <Dropdown>
        <DropdownTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Actions for ${row.original.name}`}
          >
            <MoreHorizontal size={16} />
          </Button>
        </DropdownTrigger>
        <DropdownContent align="end">
          <DropdownItem>Edit</DropdownItem>
          <DropdownItem destructive>Remove</DropdownItem>
        </DropdownContent>
      </Dropdown>
    ),
  }),
]);

export default function DataGridRowActionsExample() {
  return <DataGrid data={members} columns={columns} columnMenu={false} />;
}
