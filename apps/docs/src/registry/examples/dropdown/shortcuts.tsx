import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownShortcut,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownShortcutsExample() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownTrigger>
      <DropdownContent style={{ minWidth: "13rem" }}>
        <DropdownItem>
          Profile <DropdownShortcut>⇧⌘P</DropdownShortcut>
        </DropdownItem>
        <DropdownItem>
          Billing <DropdownShortcut>⌘B</DropdownShortcut>
        </DropdownItem>
        <DropdownItem>
          Settings <DropdownShortcut>⌘S</DropdownShortcut>
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
