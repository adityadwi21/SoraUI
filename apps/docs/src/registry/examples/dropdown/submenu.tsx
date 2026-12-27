import {
  Button,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownSub,
  DropdownSubContent,
  DropdownSubTrigger,
  DropdownTrigger,
} from "@soraui/react";

export default function DropdownSubmenuExample() {
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="outline">Open</Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownItem>Team</DropdownItem>
        <DropdownSub>
          <DropdownSubTrigger>Invite people</DropdownSubTrigger>
          <DropdownSubContent>
            <DropdownItem>By email</DropdownItem>
            <DropdownItem>With a link</DropdownItem>
          </DropdownSubContent>
        </DropdownSub>
        <DropdownItem>New team</DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}
