import { MoreHorizontal } from "lucide-react";
import {
  Button,
  DataTable,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@soraui/react";

export default function DataTableRowActionsExample() {
  return (
    <DataTable
      style={{ width: "100%" }}
      searchable={false}
      data={[
        { id: "1", name: "Homepage", edited: "Today" },
        { id: "2", name: "Pricing", edited: "Monday" },
      ]}
      columns={[
        { accessorKey: "name", header: "Page" },
        { accessorKey: "edited", header: "Edited" },
        {
          id: "actions",
          header: "Actions",
          cell: (row) => (
            <Dropdown>
              <DropdownTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Actions for ${row.name}`}
                >
                  <MoreHorizontal size={16} />
                </Button>
              </DropdownTrigger>
              <DropdownContent align="end">
                <DropdownItem>Duplicate</DropdownItem>
                <DropdownItem destructive>Delete</DropdownItem>
              </DropdownContent>
            </Dropdown>
          ),
        },
      ]}
    />
  );
}
