import { MoreHorizontal, Pencil, Share, Trash2 } from "lucide-react";
import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownDestructiveExample() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline" size="icon" aria-label="File actions">
          <MoreHorizontal size={16} />
        </Button>
      </DropdownTrigger>
      <DropdownContent align="end">
        <DropdownItem>
          <Pencil size={16} /> Rename
        </DropdownItem>
        <DropdownItem disabled>
          <Share size={16} /> Share
        </DropdownItem>
        <DropdownSeparator />
        <DropdownItem destructive>
          <Trash2 size={16} /> Delete
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
