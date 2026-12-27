import {
  Avatar,
  AvatarFallback,
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownAvatarExample() {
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
        <DropdownItem>Profile</DropdownItem>
        <DropdownItem>Log out</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
