import {
  Avatar,
  AvatarFallback,
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@soraui/react";

export default function AvatarDropdownExample() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          rounded
          aria-label="Open account menu"
        >
          <Avatar size="sm">
            <AvatarFallback>RW</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>Rina Wulandari</DropdownLabel>
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Billing</DropdownItem>
        <DropdownSeparator />
        <DropdownItem>Log out</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
